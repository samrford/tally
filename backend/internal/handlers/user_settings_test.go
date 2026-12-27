package handlers

import (
	"encoding/base64"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"regexp"
	"testing"
	"time"

	"github.com/DATA-DOG/go-sqlmock"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestUserSettingsHandler_Get_NotFound(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	mock.ExpectQuery(regexp.QuoteMeta(`SELECT user_id, ciphertext, updated_at`)).
		WithArgs("user-1").
		WillReturnRows(sqlmock.NewRows([]string{"user_id", "ciphertext", "updated_at"}))

	h := NewUserSettingsHandler(db)
	w := httptest.NewRecorder()
	h.HandleSettings(w, authed(http.MethodGet, "/v1/me/settings", "", "user-1"))

	assert.Equal(t, http.StatusNotFound, w.Code)
	assert.NoError(t, mock.ExpectationsWereMet())
}

func TestUserSettingsHandler_Get_Found(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	mock.ExpectQuery(regexp.QuoteMeta(`SELECT user_id, ciphertext, updated_at`)).
		WithArgs("user-1").
		WillReturnRows(sqlmock.NewRows([]string{"user_id", "ciphertext", "updated_at"}).
			AddRow("user-1", []byte{0xaa}, time.Now()))

	h := NewUserSettingsHandler(db)
	w := httptest.NewRecorder()
	h.HandleSettings(w, authed(http.MethodGet, "/v1/me/settings", "", "user-1"))

	assert.Equal(t, http.StatusOK, w.Code)
	var body map[string]any
	require.NoError(t, json.Unmarshal(w.Body.Bytes(), &body))
	assert.Equal(t, base64.StdEncoding.EncodeToString([]byte{0xaa}), body["ciphertext"])
	assert.NoError(t, mock.ExpectationsWereMet())
}

func TestUserSettingsHandler_Put_DecodesAndUpserts(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	ciphertext := []byte{0x01, 0x02}
	mock.ExpectQuery(regexp.QuoteMeta(`INSERT INTO user_settings`)).
		WithArgs("user-1", ciphertext).
		WillReturnRows(sqlmock.NewRows([]string{"user_id", "ciphertext", "updated_at"}).
			AddRow("user-1", ciphertext, time.Now()))

	body, _ := json.Marshal(map[string]any{
		"ciphertext": base64.StdEncoding.EncodeToString(ciphertext),
	})

	h := NewUserSettingsHandler(db)
	w := httptest.NewRecorder()
	h.HandleSettings(w, authed(http.MethodPut, "/v1/me/settings", string(body), "user-1"))

	assert.Equal(t, http.StatusOK, w.Code)
	assert.NoError(t, mock.ExpectationsWereMet())
}

func TestUserSettingsHandler_Put_RejectsInvalidCiphertext(t *testing.T) {
	db, _, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	body := `{"ciphertext":"not-base64!@#"}`

	h := NewUserSettingsHandler(db)
	w := httptest.NewRecorder()
	h.HandleSettings(w, authed(http.MethodPut, "/v1/me/settings", body, "user-1"))

	assert.Equal(t, http.StatusBadRequest, w.Code)
}
