-- +goose Up
-- One settings blob per user (main currency, etc.). Like flows, it's
-- encrypted client-side, so the server never sees what's in it.
CREATE TABLE user_settings (
    user_id    UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    ciphertext BYTEA NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- +goose Down
DROP TABLE user_settings;
