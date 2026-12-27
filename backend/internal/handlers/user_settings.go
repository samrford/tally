package handlers

import (
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"time"

	"tally/backend/internal/data"
)

type UserSettingsHandler struct {
	db *sql.DB
}

func NewUserSettingsHandler(db *sql.DB) *UserSettingsHandler {
	return &UserSettingsHandler{db: db}
}

type userSettingsDTO struct {
	Ciphertext string    `json:"ciphertext"`
	UpdatedAt  time.Time `json:"updated_at,omitempty"`
}

func toSettingsDTO(s data.UserSettings) userSettingsDTO {
	return userSettingsDTO{
		Ciphertext: base64.StdEncoding.EncodeToString(s.Ciphertext),
		UpdatedAt:  s.UpdatedAt,
	}
}

// HandleSettings handles /v1/me/settings: one encrypted blob per user.
func (h *UserSettingsHandler) HandleSettings(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		h.get(w, r)
	case http.MethodPut:
		h.put(w, r)
	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}

func (h *UserSettingsHandler) get(w http.ResponseWriter, r *http.Request) {
	userID := GetUserID(r.Context())
	s, err := data.GetUserSettings(r.Context(), h.db, userID)
	if errors.Is(err, data.ErrUserSettingsNotFound) {
		http.Error(w, `{"error":"settings not found"}`, http.StatusNotFound)
		return
	}
	if err != nil {
		log.Printf("GetUserSettings: %v", err)
		http.Error(w, `{"error":"internal error"}`, http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toSettingsDTO(*s))
}

func (h *UserSettingsHandler) put(w http.ResponseWriter, r *http.Request) {
	userID := GetUserID(r.Context())
	var dto userSettingsDTO
	if err := json.NewDecoder(r.Body).Decode(&dto); err != nil {
		http.Error(w, `{"error":"invalid body"}`, http.StatusBadRequest)
		return
	}
	ct, err := base64.StdEncoding.DecodeString(dto.Ciphertext)
	if err != nil || len(ct) == 0 {
		http.Error(w, `{"error":"invalid ciphertext"}`, http.StatusBadRequest)
		return
	}
	s, err := data.UpsertUserSettings(r.Context(), h.db, userID, ct)
	if err != nil {
		log.Printf("UpsertUserSettings: %v", err)
		http.Error(w, `{"error":"internal error"}`, http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(toSettingsDTO(*s))
}
