package handlers

import (
	"context"
	"database/sql"
	"errors"
	"log"
	"net/http"

	"tally/backend/internal/data"
)

const devAuthEmail = "dev@localhost"

// DevAuthUserID returns the user every request runs as when local dev auth
// is on (DEV_AUTH_USER_ID), or "" when it's off. It refuses on Fly, so a
// stray env var can never switch auth off in production.
func DevAuthUserID(getenv func(string) string) (string, error) {
	userID := getenv("DEV_AUTH_USER_ID")
	if userID == "" {
		return "", nil
	}
	if getenv("FLY_APP_NAME") != "" {
		return "", errors.New("DEV_AUTH_USER_ID is set on Fly; refusing to start with auth turned off")
	}
	return userID, nil
}

// DevAuthMiddleware stands in for AuthMiddleware when testing locally
// without Supabase: no token is checked, and every request runs as userID.
func DevAuthMiddleware(userID string, db *sql.DB, next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if err := data.UpsertUser(r.Context(), db, userID, devAuthEmail); err != nil {
			log.Printf("UpsertUser in dev auth: %v", err)
			http.Error(w, `{"error":"Internal server error"}`, http.StatusInternalServerError)
			return
		}
		ctx := context.WithValue(r.Context(), userIDKey, userID)
		ctx = context.WithValue(ctx, userEmailKey, devAuthEmail)
		next(w, r.WithContext(ctx))
	}
}
