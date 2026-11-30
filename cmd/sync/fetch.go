package main

import (
	"compress/gzip"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
	"time"
)

const apiURL = "https://api-rekrutmen.bkn.go.id/portal/api/spf"

type RawPersyaratan struct {
	Nama      string `json:"nama"`
	Mandatory int    `json:"mandatory"`
}

type PersyaratanRef struct {
	Nama      string `json:"nama"`
	Mandatory int    `json:"mandatory"`
}

type RawRecord struct {
	ID              string           `json:"id"`
	NamaEvent       string           `json:"nama_event"`
	Instansi        string           `json:"instansi"`
	JenisPengadaan  string           `json:"jenis_pengadaan"`
	JenisFormasi    string           `json:"jenis_formasi"`
	JabatanKode     string           `json:"jabatan_kode"`
	NamaJabatan     string           `json:"nama_jabatan"`
	GroupPendidikan string           `json:"group_pendidikan"`
	NamaPendidikan  string           `json:"nama_pendidikan"`
	LokasiFormasi   string           `json:"lokasi_formasi"`
	IsDisabilitas   string           `json:"is_disabilitas"`
	Jumlah          int              `json:"jumlah"`
	UsiaMin         int              `json:"usia_min"`
	UsiaMax         int              `json:"usia_max"`
	Jobdesc         string           `json:"jobdesc"`
	PenghasilanMin  int              `json:"penghasilan_min"`
	PenghasilanMax  int              `json:"penghasilan_max"`
	IsButuhSTR      string           `json:"is_butuh_str"`
	Persyaratan     []RawPersyaratan `json:"persyaratan"`
	PersyaratanIDs  []string         `json:"persyaratan_ids"`
}

type RawPayload struct {
	Status         int                       `json:"status"`
	Error          bool                      `json:"error"`
	Message        string                    `json:"message"`
	PersyaratanRef map[string]PersyaratanRef `json:"persyaratan_ref"`
	Data           []RawRecord               `json:"data"`
}

func loadSPF(inputFile string) (RawPayload, error) {
	var raw []byte
	var err error
	if inputFile != "" {
		raw, err = os.ReadFile(inputFile)
	} else {
		log.Println("Fetching live data from BKN API...")
		raw, err = fetchAPI()
	}
	if err != nil {
		return RawPayload{}, err
	}

	var payload RawPayload
	if err := json.Unmarshal(raw, &payload); err != nil {
		return RawPayload{}, fmt.Errorf("parse SPF JSON: %w", err)
	}
	return payload, nil
}

func fetchAPI() ([]byte, error) {
	client := &http.Client{Timeout: 60 * time.Second}
	delays := []time.Duration{5 * time.Second, 15 * time.Second, 45 * time.Second}

	var lastErr error
	for attempt, delay := range delays {
		body, err := doFetchOnce(client)
		if err == nil {
			return body, nil
		}
		lastErr = err
		log.Printf("Fetch attempt %d/%d failed: %v", attempt+1, len(delays), err)
		if attempt < len(delays)-1 {
			time.Sleep(delay)
		}
	}
	return nil, fmt.Errorf("all fetch attempts failed: %w", lastErr)
}

func doFetchOnce(client *http.Client) ([]byte, error) {
	req, err := http.NewRequest(http.MethodGet, apiURL, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Origin", "https://sscasn.bkn.go.id")
	req.Header.Set("Referer", "https://sscasn.bkn.go.id/")
	req.Header.Set("Accept", "application/json, */*")
	req.Header.Set("Accept-Encoding", "gzip")
	req.Header.Set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("HTTP %d", resp.StatusCode)
	}

	var reader io.Reader = resp.Body
	if strings.EqualFold(resp.Header.Get("Content-Encoding"), "gzip") {
		gz, err := gzip.NewReader(resp.Body)
		if err != nil {
			return nil, err
		}
		defer gz.Close()
		reader = gz
	}
	return io.ReadAll(reader)
}
