package wails

import (
	"context"
	"errors"
	"testing"

	"github.com/rxznik/gostman/internal/domain"
)

type fakeSettings struct {
	settings domain.Settings
	err      error
	updated  *domain.Settings
}

func (f *fakeSettings) Get(context.Context) (domain.Settings, error) {
	return f.settings, f.err
}

func (f *fakeSettings) Update(_ context.Context, s domain.Settings) (domain.Settings, error) {
	f.updated = &s
	if f.err != nil {
		return domain.Settings{}, f.err
	}
	return s, nil
}

func TestSettingsServiceGet(t *testing.T) {
	boom := errors.New("boom")
	tests := []struct {
		name    string
		fake    *fakeSettings
		want    Settings
		wantErr error
	}{
		{
			name: "maps settings",
			fake: &fakeSettings{settings: domain.Settings{Language: domain.LanguageEnglish, Theme: domain.ThemeDracula}},
			want: Settings{Language: "en", Theme: "dracula"},
		},
		{name: "returns error", fake: &fakeSettings{err: boom}, wantErr: boom},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := NewSettingsService(tt.fake).Get(context.Background())
			if !errors.Is(err, tt.wantErr) {
				t.Fatalf("Get() error = %v, want %v", err, tt.wantErr)
			}
			if got != tt.want {
				t.Fatalf("Get() = %+v, want %+v", got, tt.want)
			}
		})
	}
}

func TestSettingsServiceUpdate(t *testing.T) {
	boom := errors.New("boom")
	in := Settings{Language: "ru", Theme: "ayu-dark"}
	tests := []struct {
		name    string
		err     error
		want    Settings
		wantErr error
	}{
		{name: "passes settings through", want: in},
		{name: "returns error", err: boom, wantErr: boom},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			fake := &fakeSettings{err: tt.err}
			got, err := NewSettingsService(fake).Update(context.Background(), in)
			if !errors.Is(err, tt.wantErr) {
				t.Fatalf("Update() error = %v, want %v", err, tt.wantErr)
			}
			if got != tt.want {
				t.Fatalf("Update() = %+v, want %+v", got, tt.want)
			}
			want := domain.Settings{Language: domain.LanguageRussian, Theme: domain.ThemeAyuDark}
			if fake.updated == nil || *fake.updated != want {
				t.Fatalf("usecase received %+v, want %+v", fake.updated, want)
			}
		})
	}
}
