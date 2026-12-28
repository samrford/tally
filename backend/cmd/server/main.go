package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"

	"tally/backend/internal/data"
	"tally/backend/internal/handlers"
)

var version = "dev"

func corsMiddleware(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS, POST, PUT, DELETE")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next(w, r)
	}
}

func main() {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "postgres://tally:password@localhost:5433/tally?sslmode=disable"
	}

	db, err := data.InitDB(dbURL)
	if err != nil {
		log.Fatalf("Failed to initialize database: %v", err)
	}
	defer db.Close()

	devUserID, err := handlers.DevAuthUserID(os.Getenv)
	if err != nil {
		log.Fatal(err)
	}

	var authed func(h http.HandlerFunc) http.HandlerFunc
	if devUserID != "" {
		log.Printf("WARNING: dev auth is on; every request runs as user %s", devUserID)
		authed = func(h http.HandlerFunc) http.HandlerFunc {
			return corsMiddleware(handlers.DevAuthMiddleware(devUserID, db, h))
		}
	} else {
		supabaseURL := os.Getenv("SUPABASE_URL")
		if supabaseURL == "" {
			log.Fatal("SUPABASE_URL is required")
		}

		verifier, err := handlers.InitAuth(context.Background(), supabaseURL)
		if err != nil {
			log.Fatalf("Failed to initialize OIDC: %v", err)
		}

		authed = func(h http.HandlerFunc) http.HandlerFunc {
			return corsMiddleware(handlers.AuthMiddleware(verifier, db, h))
		}
	}

	userKeysHandler := handlers.NewUserKeysHandler(db)
	userSettingsHandler := handlers.NewUserSettingsHandler(db)
	flowsHandler := handlers.NewFlowsHandler(db)

	mux := http.NewServeMux()

	mux.HandleFunc("/v1/health", corsMiddleware(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"status": "ok", "version": version})
	}))

	mux.HandleFunc("/v1/me", authed(handlers.HandleMe))
	mux.HandleFunc("/v1/me/key", authed(userKeysHandler.HandleKey))
	mux.HandleFunc("/v1/me/settings", authed(userSettingsHandler.HandleSettings))
	mux.HandleFunc("/v1/flows", authed(flowsHandler.HandleCollection))
	mux.HandleFunc("/v1/flows/", authed(flowsHandler.HandleByID))

	mux.HandleFunc("/", corsMiddleware(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNotFound)
		json.NewEncoder(w).Encode(map[string]string{"error": "Not found"})
	}))

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("Server starting on :%s", port)
	log.Fatal(http.ListenAndServe(":"+port, mux))
}
