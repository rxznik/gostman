package storage

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"runtime"
	"testing"

	"github.com/rxznik/gostman/internal/domain"
	"github.com/rxznik/gostman/internal/usecase"
)

func TestSettingsStoreRoundTrip(t *testing.T) {
	tests := []struct {
		name     string
		settings domain.Settings
	}{
		{name: "defaults", settings: domain.DefaultSettings()},
		{name: "english dracula", settings: domain.Settings{Language: domain.LanguageEnglish, Theme: domain.ThemeDracula}},
		{name: "russian light", settings: domain.Settings{Language: domain.LanguageRussian, Theme: domain.ThemeLight}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			dir := filepath.Join(t.TempDir(), "gostman")
			ctx := context.Background()
			if err := NewSettingsStore(dir).Save(ctx, tt.settings); err != nil {
				t.Fatalf("Save() error = %v", err)
			}
			got, err := NewSettingsStore(dir).Load(ctx)
			if err != nil {
				t.Fatalf("Load() error = %v", err)
			}
			if got != tt.settings {
				t.Fatalf("Load() = %+v, want %+v", got, tt.settings)
			}
		})
	}
}

func TestSettingsStoreOverwrites(t *testing.T) {
	dir := t.TempDir()
	store := NewSettingsStore(dir)
	ctx := context.Background()
	first := domain.Settings{Language: domain.LanguageRussian, Theme: domain.ThemeAyuDark}
	second := domain.Settings{Language: domain.LanguageEnglish, Theme: domain.ThemeGruvboxDark}
	for _, s := range []domain.Settings{first, second} {
		if err := store.Save(ctx, s); err != nil {
			t.Fatalf("Save() error = %v", err)
		}
	}
	got, err := store.Load(ctx)
	if err != nil {
		t.Fatalf("Load() error = %v", err)
	}
	if got != second {
		t.Fatalf("Load() = %+v, want %+v", got, second)
	}
	entries, err := os.ReadDir(dir)
	if err != nil {
		t.Fatal(err)
	}
	if len(entries) != 1 || entries[0].Name() != "settings.json" {
		t.Fatalf("directory entries = %v, want only settings.json", entries)
	}
	if runtime.GOOS != "windows" {
		info, err := entries[0].Info()
		if err != nil {
			t.Fatal(err)
		}
		if perm := info.Mode().Perm(); perm != 0o600 {
			t.Fatalf("settings.json permissions = %o, want 600", perm)
		}
	}
}

func TestSettingsStoreLoad(t *testing.T) {
	tests := []struct {
		name         string
		content      *string
		want         domain.Settings
		wantNotFound bool
		wantErr      bool
	}{
		{name: "missing file", wantNotFound: true, wantErr: true},
		{name: "reads json", content: ptr(`{"language":"en","theme":"light"}`), want: domain.Settings{Language: domain.LanguageEnglish, Theme: domain.ThemeLight}},
		{name: "corrupt json", content: ptr(`{`), wantErr: true},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			dir := t.TempDir()
			if tt.content != nil {
				if err := os.WriteFile(filepath.Join(dir, "settings.json"), []byte(*tt.content), 0o600); err != nil {
					t.Fatal(err)
				}
			}
			got, err := NewSettingsStore(dir).Load(context.Background())
			if (err != nil) != tt.wantErr {
				t.Fatalf("Load() error = %v, wantErr %v", err, tt.wantErr)
			}
			if errors.Is(err, usecase.ErrSettingsNotFound) != tt.wantNotFound {
				t.Fatalf("Load() error = %v, wantNotFound %v", err, tt.wantNotFound)
			}
			if got != tt.want {
				t.Fatalf("Load() = %+v, want %+v", got, tt.want)
			}
		})
	}
}

func TestSettingsStoreCanceledContext(t *testing.T) {
	dir := t.TempDir()
	store := NewSettingsStore(dir)
	ctx, cancel := context.WithCancel(context.Background())
	cancel()

	if _, err := store.Load(ctx); !errors.Is(err, context.Canceled) {
		t.Fatalf("Load() error = %v, want context.Canceled", err)
	}
	if err := store.Save(ctx, domain.DefaultSettings()); !errors.Is(err, context.Canceled) {
		t.Fatalf("Save() error = %v, want context.Canceled", err)
	}
	if _, err := os.Stat(filepath.Join(dir, "settings.json")); !os.IsNotExist(err) {
		t.Fatalf("canceled Save() wrote a file, stat error = %v", err)
	}
}

func TestSettingsStoreSaveError(t *testing.T) {
	file := filepath.Join(t.TempDir(), "file")
	if err := os.WriteFile(file, nil, 0o600); err != nil {
		t.Fatal(err)
	}
	if err := NewSettingsStore(filepath.Join(file, "gostman")).Save(context.Background(), domain.DefaultSettings()); err == nil {
		t.Fatal("Save() error = nil, want error")
	}
}

func ptr(s string) *string { return &s }
