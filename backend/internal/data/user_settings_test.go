package data

import (
	"context"
	"errors"
	"regexp"
	"testing"
	"time"

	"github.com/DATA-DOG/go-sqlmock"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestGetUserSettings_Found(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	updatedAt := time.Date(2026, 12, 27, 9, 0, 0, 0, time.UTC)
	mock.ExpectQuery(regexp.QuoteMeta(`SELECT user_id, ciphertext, updated_at`)).
		WithArgs("user-1").
		WillReturnRows(sqlmock.NewRows([]string{"user_id", "ciphertext", "updated_at"}).
			AddRow("user-1", []byte{0xaa, 0xbb}, updatedAt))

	got, err := GetUserSettings(context.Background(), db, "user-1")
	require.NoError(t, err)
	assert.Equal(t, "user-1", got.UserID)
	assert.Equal(t, []byte{0xaa, 0xbb}, got.Ciphertext)
	assert.Equal(t, updatedAt, got.UpdatedAt)
	assert.NoError(t, mock.ExpectationsWereMet())
}

func TestGetUserSettings_NotFound(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	mock.ExpectQuery(regexp.QuoteMeta(`SELECT user_id, ciphertext, updated_at`)).
		WithArgs("missing-user").
		WillReturnRows(sqlmock.NewRows([]string{"user_id", "ciphertext", "updated_at"}))

	_, err = GetUserSettings(context.Background(), db, "missing-user")
	assert.True(t, errors.Is(err, ErrUserSettingsNotFound))
	assert.NoError(t, mock.ExpectationsWereMet())
}

func TestUpsertUserSettings(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	updatedAt := time.Date(2026, 12, 27, 9, 0, 0, 0, time.UTC)
	mock.ExpectQuery(regexp.QuoteMeta(`INSERT INTO user_settings`)).
		WithArgs("user-1", []byte{0x01}).
		WillReturnRows(sqlmock.NewRows([]string{"user_id", "ciphertext", "updated_at"}).
			AddRow("user-1", []byte{0x01}, updatedAt))

	got, err := UpsertUserSettings(context.Background(), db, "user-1", []byte{0x01})
	require.NoError(t, err)
	assert.Equal(t, []byte{0x01}, got.Ciphertext)
	assert.Equal(t, updatedAt, got.UpdatedAt)
	assert.NoError(t, mock.ExpectationsWereMet())
}
