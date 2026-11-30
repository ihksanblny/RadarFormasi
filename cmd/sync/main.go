// sscasn-sync: Zero-dependency Go CLI for Opsi B (Static Data Pipeline).
//
// Usage:
//   go run ./cmd/sync                                     # fetch live BKN API -> public/data/
//   go run ./cmd/sync --input .cache/spf_raw_2026.json    # offline test using local cache
package main

import (
	"flag"
	"fmt"
	"log"
	"path/filepath"
	"sort"
	"strings"
	"time"
)

func main() {
	inputFile := flag.String("input", "", "Optional local SPF JSON file (skip live API fetch)")
	skbFile := flag.String("skb", filepath.Join("data", "skb_mapping_2026.json"), "Path to SKB mapping JSON")
	outDir := flag.String("out-dir", filepath.Join("public", "data"), "Output directory for static files")
	flag.Parse()

	payload, err := loadSPF(*inputFile)
	if err != nil {
		log.Fatalf("Failed to load SPF data: %v", err)
	}
	skbMap, err := loadSKBMap(*skbFile)
	if err != nil {
		log.Fatalf("Failed to load SKB mapping (%s): %v", *skbFile, err)
	}

	out, meta := transform(payload, skbMap)
	if err := writeOutputs(*outDir, out, meta); err != nil {
		log.Fatalf("Failed to write outputs: %v", err)
	}
}

func transform(payload RawPayload, skbMap map[string]SKBEntry) (OutputJSON, MetaJSON) {
	persRef := make(map[string]PersyaratanRef, len(payload.PersyaratanRef))
	keyToPID := make(map[string]string, len(payload.PersyaratanRef))
	for pid, pref := range payload.PersyaratanRef {
		persRef[pid] = pref
		keyToPID[fmt.Sprintf("%d|%s", pref.Mandatory, pref.Nama)] = pid
	}

	rows := make([]EnrichedFormasi, 0, len(payload.Data))
	skbCounts := make(map[string]int)
	tierCounts := make(map[string]int)
	instMap := make(map[string]*InstansiSummary)
	totalKuota := 0

	for _, rec := range payload.Data {
		if rec.JenisPengadaan != "CPNS" {
			continue
		}

		pids := resolvePersyaratanIDs(rec, persRef, keyToPID)
		syaratText := joinPersyaratanText(pids, persRef)
		prodiCount := countProdi(rec.NamaPendidikan)
		skbType, catW, nonCatW, nonCatComp, elim := resolveSKB(rec, skbMap)
		skor, tier, alasan := scoreCompetition(rec, prodiCount, skbType, elim, syaratText)

		rows = append(rows, EnrichedFormasi{
			ID:                rec.ID,
			NamaEvent:         rec.NamaEvent,
			Instansi:          rec.Instansi,
			JenisFormasi:      rec.JenisFormasi,
			JabatanKode:       rec.JabatanKode,
			NamaJabatan:       rec.NamaJabatan,
			LokasiFormasi:     rec.LokasiFormasi,
			Jumlah:            rec.Jumlah,
			GroupPendidikan:   rec.GroupPendidikan,
			NamaPendidikan:    rec.NamaPendidikan,
			JumlahProdi:       prodiCount,
			UsiaMin:           rec.UsiaMin,
			UsiaMax:           rec.UsiaMax,
			PenghasilanMin:    rec.PenghasilanMin,
			PenghasilanMax:    rec.PenghasilanMax,
			IsDisabilitas:     rec.IsDisabilitas,
			IsButuhSTR:        rec.IsButuhSTR,
			SKBType:           skbType,
			CATWeightPct:      catW,
			NonCATWeightPct:   nonCatW,
			NonCATComponents:  nonCatComp,
			EliminatoryTests:  elim,
			SkorPersaingan:    skor,
			TingkatPersaingan: tier,
			AlasanSkor:        alasan,
			Jobdesc:           cleanText(rec.Jobdesc),
			PersyaratanIDs:    pids,
		})

		totalKuota += rec.Jumlah
		skbCounts[skbType]++
		tierCounts[tier]++

		sum, ok := instMap[rec.Instansi]
		if !ok {
			st := skbType
			if orig, exists := skbMap[rec.Instansi]; exists {
				st = orig.SKBType
			}
			sum = &InstansiSummary{Instansi: rec.Instansi, SKBType: st}
			instMap[rec.Instansi] = sum
		}
		sum.FormasiCount++
		sum.KuotaTotal += rec.Jumlah
	}

	instList := make([]InstansiSummary, 0, len(instMap))
	for _, v := range instMap {
		instList = append(instList, *v)
	}
	sort.Slice(instList, func(i, j int) bool {
		return instList[i].KuotaTotal > instList[j].KuotaTotal
	})

	nowWIB := time.Now().In(time.FixedZone("WIB", 7*3600)).Format(time.RFC3339)

	return OutputJSON{
			UpdatedAtWIB:   nowWIB,
			Total:          len(rows),
			PersyaratanRef: persRef,
			Data:           rows,
		}, MetaJSON{
			UpdatedAtWIB:        nowWIB,
			TotalFormasi:        len(rows),
			TotalKuota:          totalKuota,
			SKBBreakdown:        skbCounts,
			PersainganBreakdown: tierCounts,
			Instansi:            instList,
		}
}

func resolvePersyaratanIDs(rec RawRecord, persRef map[string]PersyaratanRef, keyToPID map[string]string) []string {
	if len(rec.PersyaratanIDs) > 0 || len(rec.Persyaratan) == 0 {
		return rec.PersyaratanIDs
	}
	pids := make([]string, 0, len(rec.Persyaratan))
	for _, p := range rec.Persyaratan {
		nama := cleanText(p.Nama)
		k := fmt.Sprintf("%d|%s", p.Mandatory, nama)
		pid, ok := keyToPID[k]
		if !ok {
			pid = fmt.Sprintf("P%02d", len(persRef)+1)
			keyToPID[k] = pid
			persRef[pid] = PersyaratanRef{Nama: nama, Mandatory: p.Mandatory}
		}
		pids = append(pids, pid)
	}
	return pids
}

func joinPersyaratanText(pids []string, persRef map[string]PersyaratanRef) string {
	var b strings.Builder
	for _, pid := range pids {
		if p, ok := persRef[pid]; ok {
			b.WriteString(p.Nama)
			b.WriteByte(' ')
		}
	}
	return b.String()
}
