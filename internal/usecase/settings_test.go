package usecase

import (
	"context"
	"errors"
	"fmt"
	"testing"

	"github.com/rxznik/gostman/internal/domain"
)

type fakeSettingsRepo struct {
	stored  domain.Settings
	loadErr error
	saveErr error
	saved   []domain.Settings
}

func (f *fakeSettingsRepo) Load(context.Context) (domain.Settings, error) {
	return f.stored, f.loadErr
}

func (f *fakeSettingsRepo) Save(_ context.Context, s domain.Settings) error {
	if f.saveErr != nil {
		return f.saveErr
	}
	f.saved = append(f.saved, s)
	return nil
}

func TestSettingsServiceGet(t *testing.T) {
	boom := errors.New("boom")
	custom := domain.Settings{Language: domain.LanguageEnglish, Theme: domain.ThemeGruvboxDark}
	tests := []struct {
		name    string
		repo    *fakeSettingsRepo
		want    domain.Settings
		wantErr error
	}{
		{name: "stored settings", repo: &fakeSettingsRepo{stored: custom}, want: custom},
		{name: "missing settings use defaults", repo: &fakeSettingsRepo{loadErr: fmt.Errorf("load: %w", ErrSettingsNotFound)}, want: domain.DefaultSettings()},
		{name: "unknown values fall back to defaults", repo: &fakeSettingsRepo{stored: domain.Settings{Language: "xx", Theme: domain.ThemeLight}}, want: domain.Settings{Language: domain.LanguageRussian, Theme: domain.ThemeLight}},
		{name: "storage error is returned", repo: &fakeSettingsRepo{loadErr: boom}, wantErr: boom},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := NewSettingsService(tt.repo).Get(context.Background())
			if !errors.Is(err, tt.wantErr) {
				t.Fatalf("Get() error = %v, want %v", err, tt.wantErr)
			}
			if got != tt.want {
				t.Fatalf("Get() = %+v, want %+v", got, tt.want)
			}
			if len(tt.repo.saved) != 0 {
				t.Fatalf("Get() saved settings unexpectedly: %+v", tt.repo.saved)
			}
		})
	}
}

func TestSettingsServiceUpdate(t *testing.T) {
	boom := errors.New("boom")
	valid := domain.Settings{Language: domain.LanguageEnglish, Theme: domain.ThemeAyuDark}
	tests := []struct {
		name      string
		in        domain.Settings
		saveErr   error
		wantErr   error
		wantSaved bool
	}{
		{name: "saves valid settings", in: valid, wantSaved: true},
		{name: "rejects invalid language", in: domain.Settings{Language: "xx", Theme: domain.ThemeDark}, wantErr: domain.ErrInvalidLanguage},
		{name: "rejects invalid theme", in: domain.Settings{Language: domain.LanguageRussian, Theme: "xx"}, wantErr: domain.ErrInvalidTheme},
		{name: "returns storage error", in: valid, saveErr: boom, wantErr: boom},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			repo := &fakeSettingsRepo{saveErr: tt.saveErr}
			got, err := NewSettingsService(repo).Update(context.Background(), tt.in)
			if !errors.Is(err, tt.wantErr) {
				t.Fatalf("Update() error = %v, want %v", err, tt.wantErr)
			}
			if !tt.wantSaved {
				if len(repo.saved) != 0 {
					t.Fatalf("Update() saved %+v, want nothing", repo.saved)
				}
				return
			}
			if got != tt.in {
				t.Fatalf("Update() = %+v, want %+v", got, tt.in)
			}
			if len(repo.saved) != 1 || repo.saved[0] != tt.in {
				t.Fatalf("saved = %+v, want [%+v]", repo.saved, tt.in)
			}
		})
	}
}
