package main

import (
	"encoding/csv"
	"encoding/json"
	"log"
	"os"
	"path/filepath"
	"strconv"
)

type EnrichedFormasi struct {
	ID                string   `json:"id"`
	NamaEvent         string   `json:"nama_event"`
	Instansi          string   `json:"instansi"`
	JenisFormasi      string   `json:"jenis_formasi"`
	JabatanKode       string   `json:"jabatan_kode"`
	NamaJabatan       string   `json:"nama_jabatan"`
	LokasiFormasi     string   `json:"lokasi_formasi"`
	Jumlah            int      `json:"jumlah"`
	GroupPendidikan   string   `json:"group_pendidikan,omitempty"`
	NamaPendidikan    string   `json:"nama_pendidikan,omitempty"`
	JumlahProdi       int      `json:"jumlah_prodi"`
	UsiaMin           int      `json:"usia_min"`
	UsiaMax           int      `json:"usia_max"`
	PenghasilanMin    int      `json:"penghasilan_min,omitempty"`
	PenghasilanMax    int      `json:"penghasilan_max,omitempty"`
	IsDisabilitas     string   `json:"is_disabilitas,omitempty"`
	IsButuhSTR        string   `json:"is_butuh_str,omitempty"`
	SKBType           string   `json:"skb_type"`
	CATWeightPct      string   `json:"cat_weight_pct,omitempty"`
	NonCATWeightPct   string   `json:"non_cat_weight_pct,omitempty"`
	NonCATComponents  string   `json:"non_cat_components,omitempty"`
	EliminatoryTests  string   `json:"eliminatory_tests,omitempty"`
	SkorPersaingan    int      `json:"skor_persaingan"`
	TingkatPersaingan string   `json:"tingkat_persaingan"`
	AlasanSkor        string   `json:"alasan_skor,omitempty"`
	Jobdesc           string   `json:"jobdesc,omitempty"`
	PersyaratanIDs    []string `json:"persyaratan_ids,omitempty"`
}

type OutputJSON struct {
	UpdatedAtWIB   string                    `json:"updated_at_wib"`
	Total          int                       `json:"total"`
	PersyaratanRef map[string]PersyaratanRef `json:"persyaratan_ref"`
	Data           []EnrichedFormasi         `json:"data"`
}

type InstansiSummary struct {
	Instansi     string `json:"instansi"`
	FormasiCount int    `json:"formasi_count"`
	KuotaTotal   int    `json:"kuota_total"`
	SKBType      string `json:"skb_type"`
}

type MetaJSON struct {
	UpdatedAtWIB        string            `json:"updated_at_wib"`
	TotalFormasi        int               `json:"total_formasi"`
	TotalKuota          int               `json:"total_kuota"`
	SKBBreakdown        map[string]int    `json:"skb_breakdown"`
	PersainganBreakdown map[string]int    `json:"persaingan_breakdown"`
	Instansi            []InstansiSummary `json:"instansi"`
}

func writeOutputs(outDir string, out OutputJSON, meta MetaJSON) error {
	if err := os.MkdirAll(outDir, 0o755); err != nil {
		return err
	}

	jsonBytes, err := json.Marshal(out)
	if err != nil {
		return err
	}
	jsonPath := filepath.Join(outDir, "formasi_cpns_2026.json")
	if err := atomicWrite(jsonPath, jsonBytes); err != nil {
		return err
	}

	csvPath := filepath.Join(outDir, "formasi_cpns_2026.csv")
	if err := writeCSV(csvPath, out.Data); err != nil {
		return err
	}

	metaBytes, err := json.MarshalIndent(meta, "", "  ")
	if err != nil {
		return err
	}
	metaPath := filepath.Join(outDir, "meta.json")
	if err := atomicWrite(metaPath, metaBytes); err != nil {
		return err
	}

	log.Printf("Done! Exported %d CPNS rows (%d kuota) -> %s", meta.TotalFormasi, meta.TotalKuota, outDir)
	log.Printf("  - %s (%.2f MB)", jsonPath, float64(len(jsonBytes))/1e6)
	log.Printf("  - %s", csvPath)
	log.Printf("  - %s", metaPath)
	return nil
}

func atomicWrite(path string, data []byte) error {
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}

func writeCSV(path string, rows []EnrichedFormasi) error {
	tmp := path + ".tmp"
	f, err := os.Create(tmp)
	if err != nil {
		return err
	}
	// UTF-8 BOM for clean Excel rendering on Windows
	if _, err := f.Write([]byte{0xEF, 0xBB, 0xBF}); err != nil {
		f.Close()
		return err
	}

	w := csv.NewWriter(f)
	header := []string{
		"id", "nama_event", "instansi", "jenis_formasi", "jabatan_kode", "nama_jabatan",
		"lokasi_formasi", "jumlah", "group_pendidikan", "nama_pendidikan", "jumlah_prodi",
		"usia_min", "usia_max", "penghasilan_min", "penghasilan_max", "is_disabilitas",
		"is_butuh_str", "skb_type", "cat_weight_pct", "non_cat_weight_pct",
		"non_cat_components", "eliminatory_tests", "skor_persaingan", "tingkat_persaingan",
		"alasan_skor", "jobdesc", "jumlah_persyaratan",
	}
	if err := w.Write(header); err != nil {
		f.Close()
		return err
	}
	for _, r := range rows {
		rec := []string{
			r.ID, r.NamaEvent, r.Instansi, r.JenisFormasi, r.JabatanKode, r.NamaJabatan,
			r.LokasiFormasi, strconv.Itoa(r.Jumlah), r.GroupPendidikan, r.NamaPendidikan,
			strconv.Itoa(r.JumlahProdi), strconv.Itoa(r.UsiaMin), strconv.Itoa(r.UsiaMax),
			strconv.Itoa(r.PenghasilanMin), strconv.Itoa(r.PenghasilanMax), r.IsDisabilitas,
			r.IsButuhSTR, r.SKBType, r.CATWeightPct, r.NonCATWeightPct, r.NonCATComponents,
			r.EliminatoryTests, strconv.Itoa(r.SkorPersaingan), r.TingkatPersaingan,
			r.AlasanSkor, r.Jobdesc, strconv.Itoa(len(r.PersyaratanIDs)),
		}
		if err := w.Write(rec); err != nil {
			f.Close()
			return err
		}
	}
	w.Flush()
	if err := w.Error(); err != nil {
		f.Close()
		return err
	}
	if err := f.Close(); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}
