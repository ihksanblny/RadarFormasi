package main

import (
	"compress/gzip"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
)

const (
	apiBaseURL = "https://api-rekrutmen.bkn.go.id/portal/api"
	eventsURL  = apiBaseURL + "/event"
	spfBaseURL = apiBaseURL + "/spf"
)

type EventItem struct {
	EventID   string `json:"event_id"`
	NamaEvent string `json:"nama_event"`
}

type EventsPayload struct {
	Error   bool        `json:"error"`
	Message string      `json:"message"`
	Data    []EventItem `json:"data"`
}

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
	if inputFile != "" {
		raw, err := os.ReadFile(inputFile)
		if err != nil {
			return RawPayload{}, err
		}
		var payload RawPayload
		if err := json.Unmarshal(raw, &payload); err != nil {
			return RawPayload{}, fmt.Errorf("parse SPF JSON: %w", err)
		}
		return payload, nil
	}

	log.Println("Fetching event list from BKN API...")
	evBytes, err := fetchURL(eventsURL)
	if err != nil {
		return RawPayload{}, fmt.Errorf("fetch events: %w", err)
	}
	var evPayload EventsPayload
	if err := json.Unmarshal(evBytes, &evPayload); err != nil {
		return RawPayload{}, fmt.Errorf("parse events JSON: %w", err)
	}
	if evPayload.Error || len(evPayload.Data) == 0 {
		return RawPayload{}, fmt.Errorf("empty or error event list: %s", evPayload.Message)
	}

	// Pilih event CPNS Nasional (atau ambil semua jika tidak ada nama spesifik)
	var targetEvents []EventItem
	for _, ev := range evPayload.Data {
		if strings.Contains(strings.ToLower(ev.NamaEvent), "casn nasional") {
			targetEvents = append(targetEvents, ev)
		}
	}
	if len(targetEvents) == 0 {
		targetEvents = evPayload.Data
	}

	merged := RawPayload{Status: 200, Message: "success"}
	for _, ev := range targetEvents {
		targetURL := fmt.Sprintf("%s/%s", spfBaseURL, url.PathEscape(ev.EventID))
		log.Printf("Fetching formasi for %q (%s)...", ev.NamaEvent, ev.EventID)
		raw, err := fetchURL(targetURL)
		if err != nil {
			return RawPayload{}, fmt.Errorf("fetch event %s: %w", ev.EventID, err)
		}
		var part RawPayload
		if err := json.Unmarshal(raw, &part); err != nil {
			return RawPayload{}, fmt.Errorf("parse event %s JSON: %w", ev.EventID, err)
		}
		merged.Data = append(merged.Data, part.Data...)
	}
	return merged, nil
}

func fetchURL(targetURL string) ([]byte, error) {
	client := &http.Client{Timeout: 60 * time.Second}
	delays := []time.Duration{5 * time.Second, 15 * time.Second, 45 * time.Second}

	var lastErr error
	for attempt, delay := range delays {
		body, err := doFetchOnce(client, targetURL)
		if err == nil {
			return body, nil
		}
		lastErr = err
		log.Printf("Fetch attempt %d/%d failed (%s): %v", attempt+1, len(delays), targetURL, err)
		if attempt < len(delays)-1 {
			time.Sleep(delay)
		}
	}
	return nil, fmt.Errorf("all fetch attempts failed: %w", lastErr)
}

func doFetchOnce(client *http.Client, targetURL string) ([]byte, error) {
	req, err := http.NewRequest(http.MethodGet, targetURL, nil)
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
