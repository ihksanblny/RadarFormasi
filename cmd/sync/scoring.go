package main

import (
	"encoding/json"
	"fmt"
	"math"
	"os"
	"regexp"
	"strconv"
	"strings"
)

type SKBEntry struct {
	Instansi         string   `json:"instansi"`
	SKBType          string   `json:"skb_type"`
	CATWeightPct     *int     `json:"cat_weight_pct"`
	NonCATWeightPct  *int     `json:"non_cat_weight_pct"`
	NonCATComponents []string `json:"non_cat_components"`
	EliminatoryTests []string `json:"eliminatory_tests"`
}

type SKBFile struct {
	Instansi []SKBEntry `json:"instansi"`
}

// ponytail: heuristic popularity baseline from BKN CPNS 2024 agency ratios (0-25 pts).
// Upgrade path: recalibrate once BKN publishes live 2026 applicant counts.
var instansiPopularity = map[string]float64{
	"Kementerian Hukum":                        24,
	"Kementerian Imigrasi dan Pemasyarakatan":  24,
	"Kementerian Keuangan":                     24,
	"Kementerian Agama":                        21,
	"Mahkamah Agung RI":                        20,
	"Kejaksaan Republik Indonesia":             19,
	"Badan Pemeriksa Keuangan":                 19,
	"Badan Pusat Statistik":                    18,
	"Badan Pengawasan Keuangan dan Pembangunan": 18,
	"Kementerian Luar Negeri":                  18,
	"Kementerian Kesehatan":                    18,
	"Kementerian Pendidikan Dasar dan Menengah": 17,
	"Kementerian Hak Asasi Manusia":            17,
	"Badan Gizi Nasional":                      17,
	"Badan Intelijen Negara":                   16,
	"Kementerian Pertanian":                    16,
	"Kementerian Kelautan dan Perikanan":       15,
	"Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional": 15,
	"Kementerian Koperasi":         15,
	"Kepolisian Negara":            15,
	"Badan Siber dan Sandi Negara": 14,
	"Kementerian Kehutanan":        13,
}

var (
	reHTML      = regexp.MustCompile(`<[^>]+>`)
	reSpaces    = regexp.MustCompile(`\s+`)
	reTOEFL     = regexp.MustCompile(`(?i)\b(toefl|ielts|toeic|bahasa inggris)\b`)
	reFisik     = regexp.MustCompile(`(?i)\b(tinggi badan|buta warna|kesamaptaan|tidak bertato|tidak bertindik)\b`)
	reJawaPusat = regexp.MustCompile(`(?i)\b(jakarta|pusat|jawa|bandung|surabaya|semarang|yogyakarta|banten|bogor|depok|tangerang|bekasi|malang|solo|surakarta)\b`)
	reTimur3T   = regexp.MustCompile(`(?i)\b(papua|maluku|nusa tenggara timur|ntt|kalimantan utara|sulawesi barat|gorontalo|bangka belitung)\b`)
)

func loadSKBMap(path string) (map[string]SKBEntry, error) {
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var skbFile SKBFile
	if err := json.Unmarshal(raw, &skbFile); err != nil {
		return nil, err
	}
	m := make(map[string]SKBEntry, len(skbFile.Instansi))
	for _, entry := range skbFile.Instansi {
		m[entry.Instansi] = entry
	}
	return m, nil
}

func cleanText(s string) string {
	if s == "" {
		return ""
	}
	return strings.TrimSpace(reSpaces.ReplaceAllString(reHTML.ReplaceAllString(s, ""), " "))
}

func countProdi(raw string) int {
	n := 0
	for _, p := range strings.Split(raw, "|") {
		if strings.TrimSpace(p) != "" {
			n++
		}
	}
	return n
}

func resolveSKB(rec RawRecord, skbMap map[string]SKBEntry) (skbType, catW, nonCatW, nonCatComp, elim string) {
	info, ok := skbMap[rec.Instansi]
	if !ok {
		return "UNKNOWN", "", "", "", ""
	}
	skbType = info.SKBType
	if info.CATWeightPct != nil {
		catW = strconv.Itoa(*info.CATWeightPct)
	}
	if info.NonCATWeightPct != nil {
		nonCatW = strconv.Itoa(*info.NonCATWeightPct)
	}
	nonCatComp = strings.Join(info.NonCATComponents, " ; ")
	elim = strings.Join(info.EliminatoryTests, " ; ")

	if skbType == "HYBRID_PER_JABATAN" {
		jab := strings.ToUpper(rec.NamaJabatan)
		if strings.Contains(jab, "POLISI KEHUTANAN") || strings.Contains(jab, "MANGGALA AGNI") {
			skbType = "CAT_PLUS_NON_CAT"
		} else {
			skbType = "CAT_ONLY"
			catW, nonCatW, nonCatComp, elim = "100", "0", "", ""
		}
	}
	return
}

func scoreCompetition(rec RawRecord, prodiCount int, skbType, elim, syaratText string) (int, string, string) {
	var reasons []string
	score := 15.0
	if pts, ok := instansiPopularity[rec.Instansi]; ok {
		score = pts
	}

	gp := strings.ToUpper(rec.GroupPendidikan)
	switch {
	case strings.Contains(gp, "SLTA"):
		score += 22
		reasons = append(reasons, "SLTA(padat)")
	case strings.Contains(gp, "S-1") || strings.Contains(gp, "DIPLOMA IV"):
		score += 17
	case strings.Contains(gp, "DIPLOMA III"):
		score += 14
	case strings.Contains(gp, "PROFESI"):
		score += 9
		reasons = append(reasons, "Profesi(spesifik)")
	case strings.Contains(gp, "S-2"):
		score += 7
		reasons = append(reasons, "S-2(spesifik)")
	case strings.Contains(gp, "S-3"):
		score += 3
		reasons = append(reasons, "S-3(langka)")
	default:
		score += 12
	}

	if prodiCount >= 10 {
		score += 8
		reasons = append(reasons, fmt.Sprintf("%d prodi", prodiCount))
	} else if prodiCount >= 4 {
		score += 5
	} else if prodiCount >= 2 {
		score += 2
	}

	jumlah := max(1, rec.Jumlah)
	score += math.Max(2.0, 18.0-4.0*math.Log10(float64(jumlah))*2.5)
	if jumlah == 1 {
		reasons = append(reasons, "kuota=1")
	} else if jumlah >= 50 {
		reasons = append(reasons, fmt.Sprintf("kuota besar(%d)", jumlah))
	}

	jf := strings.ToUpper(rec.JenisFormasi)
	switch {
	case jf == "" || jf == "UMUM":
		score += 12
	case strings.Contains(jf, "LULUSAN TERBAIK") || strings.Contains(jf, "CUMLAUDE"):
		score -= 8
		reasons = append(reasons, "Cumlaude")
	case strings.Contains(jf, "DISABILITAS"):
		score -= 18
		reasons = append(reasons, "Disabilitas")
	case strings.Contains(jf, "PAPUA") || strings.Contains(jf, "KALIMANTAN"):
		score -= 16
		reasons = append(reasons, "Afirmasi daerah")
	}

	switch {
	case rec.PenghasilanMax >= 12_000_000:
		score += 10
		reasons = append(reasons, "gaji tinggi")
	case rec.PenghasilanMax >= 9_000_000:
		score += 7
	case rec.PenghasilanMax >= 6_500_000:
		score += 4
	default:
		score += 2
	}

	if reJawaPusat.MatchString(rec.LokasiFormasi) {
		score += 6
		reasons = append(reasons, "Jawa/Pusat")
	} else if reTimur3T.MatchString(rec.LokasiFormasi) {
		score -= 6
		reasons = append(reasons, "Wilayah Timur/3T")
	}

	if rec.IsButuhSTR == "1" {
		score -= 10
		reasons = append(reasons, "wajib STR")
	}
	if reTOEFL.MatchString(syaratText) {
		score -= 6
		reasons = append(reasons, "syarat TOEFL/Inggris")
	}
	if reFisik.MatchString(syaratText) {
		score -= 5
		reasons = append(reasons, "syarat fisik")
	}

	if skbType == "CAT_ONLY" {
		score += 4
		reasons = append(reasons, "SKB Full CAT")
	} else if elim != "" {
		score -= 4
		reasons = append(reasons, "SKB sistem gugur")
	}

	final := max(1, min(100, int(math.Round(score))))
	tier := "Rendah"
	switch {
	case final >= 75:
		tier = "Sangat Ketat"
	case final >= 55:
		tier = "Tinggi"
	case final >= 35:
		tier = "Sedang"
	}
	return final, tier, strings.Join(reasons, ", ")
}
