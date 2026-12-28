package handlers

import (
	"net/http"
	"net/http/httptest"
	"regexp"
	"testing"

	"github.com/DATA-DOG/go-sqlmock"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func fakeEnv(vars map[string]string) func(string) string {
	return func(key string) string { return vars[key] }
}

func TestDevAuthUserID_OffByDefault(t *testing.T) {
	userID, err := DevAuthUserID(fakeEnv(map[string]string{}))
	require.NoError(t, err)
	assert.Equal(t, "", userID)
}

func TestDevAuthUserID_On(t *testing.T) {
	userID, err := DevAuthUserID(fakeEnv(map[string]string{"DEV_AUTH_USER_ID": "dev-user"}))
	require.NoError(t, err)
	assert.Equal(t, "dev-user", userID)
}

func TestDevAuthUserID_RefusesOnFly(t *testing.T) {
	_, err := DevAuthUserID(fakeEnv(map[string]string{
		"DEV_AUTH_USER_ID": "dev-user",
		"FLY_APP_NAME":     "tally-backend",
	}))
	assert.Error(t, err)
}

func TestDevAuthMiddleware_RunsAsDevUserWithoutToken(t *testing.T) {
	db, mock, err := sqlmock.New()
	require.NoError(t, err)
	defer db.Close()

	mock.ExpectExec(regexp.QuoteMeta(`INSERT INTO users`)).
		WithArgs("dev-user", "dev@localhost").
		WillReturnResult(sqlmock.NewResult(0, 1))

	var gotUserID string
	next := func(w http.ResponseWriter, r *http.Request) {
		gotUserID = GetUserID(r.Context())
	}

	w := httptest.NewRecorder()
	DevAuthMiddleware("dev-user", db, next)(w, httptest.NewRequest(http.MethodGet, "/v1/flows", nil))

	assert.Equal(t, http.StatusOK, w.Code)
	assert.Equal(t, "dev-user", gotUserID)
	assert.NoError(t, mock.ExpectationsWereMet())
}
