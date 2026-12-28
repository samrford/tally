package data

import (
	"context"
	"database/sql"
	"errors"
	"time"
)

type UserSettings struct {
	UserID     string
	Ciphertext []byte
	UpdatedAt  time.Time
}

var ErrUserSettingsNotFound = errors.New("user settings not found")

func GetUserSettings(ctx context.Context, db *sql.DB, userID string) (*UserSettings, error) {
	row := db.QueryRowContext(ctx, `
		SELECT user_id, ciphertext, updated_at
		FROM user_settings
		WHERE user_id = $1
	`, userID)

	var s UserSettings
	err := row.Scan(&s.UserID, &s.Ciphertext, &s.UpdatedAt)
	if errors.Is(err, sql.ErrNoRows) {
		return nil, ErrUserSettingsNotFound
	}
	if err != nil {
		return nil, err
	}
	return &s, nil
}

func UpsertUserSettings(ctx context.Context, db *sql.DB, userID string, ciphertext []byte) (*UserSettings, error) {
	row := db.QueryRowContext(ctx, `
		INSERT INTO user_settings (user_id, ciphertext)
		VALUES ($1, $2)
		ON CONFLICT (user_id) DO UPDATE SET
			ciphertext = EXCLUDED.ciphertext,
			updated_at = NOW()
		RETURNING user_id, ciphertext, updated_at
	`, userID, ciphertext)

	var s UserSettings
	if err := row.Scan(&s.UserID, &s.Ciphertext, &s.UpdatedAt); err != nil {
		return nil, err
	}
	return &s, nil
}
