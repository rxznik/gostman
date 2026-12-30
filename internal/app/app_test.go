package app

import (
	"context"
	"os"
	"path/filepath"
	"testing"

	"github.com/rxznik/gostman/internal/delivery/wails"
)

func TestServicesPersistSettings(t *testing.T) {
	tests := []struct {
		name     string
		settings wails.Settings
	}{
		{name: "english light", settings: wails.Settings{Language: "en", Theme: "light"}},
		{name: "russian gruvbox", settings: wails.Settings{Language: "ru", Theme: "gruvbox-dark"}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			dir := t.TempDir()
			ctx := context.Background()
			if _, err := newServices(dir).settings.Update(ctx, tt.settings); err != nil {
				t.Fatalf("Update() error = %v", err)
			}
			got, err := newServices(dir).settings.Get(ctx)
			if err != nil {
				t.Fatalf("Get() error = %v", err)
			}
			if got != tt.settings {
				t.Fatalf("Get() = %+v, want %+v", got, tt.settings)
			}
			if _, err := os.Stat(filepath.Join(dir, "settings.json")); err != nil {
				t.Fatalf("settings were not stored in the data directory: %v", err)
			}
		})
	}
}
