package domain

import (
	"errors"
	"testing"
)

func TestDefaultSettings(t *testing.T) {
	got := DefaultSettings()
	want := Settings{Language: LanguageRussian, Theme: ThemeDark}
	if got != want {
		t.Fatalf("DefaultSettings() = %+v, want %+v", got, want)
	}
	if err := got.Validate(); err != nil {
		t.Fatalf("DefaultSettings().Validate() = %v, want nil", err)
	}
}

func TestSettingsValidate(t *testing.T) {
	tests := []struct {
		name     string
		settings Settings
		wantErr  error
	}{
		{name: "russian dark", settings: Settings{Language: "ru", Theme: "dark"}},
		{name: "english light", settings: Settings{Language: "en", Theme: "light"}},
		{name: "dracula", settings: Settings{Language: "en", Theme: "dracula"}},
		{name: "ayu dark", settings: Settings{Language: "ru", Theme: "ayu-dark"}},
		{name: "gruvbox dark", settings: Settings{Language: "en", Theme: "gruvbox-dark"}},
		{name: "empty language", settings: Settings{Theme: "dark"}, wantErr: ErrInvalidLanguage},
		{name: "unknown language", settings: Settings{Language: "de", Theme: "dark"}, wantErr: ErrInvalidLanguage},
		{name: "empty theme", settings: Settings{Language: "ru"}, wantErr: ErrInvalidTheme},
		{name: "unknown theme", settings: Settings{Language: "ru", Theme: "solarized"}, wantErr: ErrInvalidTheme},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.settings.Validate()
			if !errors.Is(err, tt.wantErr) {
				t.Fatalf("Validate() = %v, want %v", err, tt.wantErr)
			}
		})
	}
}

func TestSettingsWithDefaults(t *testing.T) {
	tests := []struct {
		name string
		in   Settings
		want Settings
	}{
		{name: "keeps valid", in: Settings{Language: LanguageEnglish, Theme: ThemeDracula}, want: Settings{Language: LanguageEnglish, Theme: ThemeDracula}},
		{name: "fills empty", in: Settings{}, want: DefaultSettings()},
		{name: "replaces unknown language", in: Settings{Language: "fr", Theme: ThemeAyuDark}, want: Settings{Language: LanguageRussian, Theme: ThemeAyuDark}},
		{name: "replaces unknown theme", in: Settings{Language: LanguageEnglish, Theme: "neon"}, want: Settings{Language: LanguageEnglish, Theme: ThemeDark}},
		{name: "keeps light", in: Settings{Language: LanguageRussian, Theme: ThemeLight}, want: Settings{Language: LanguageRussian, Theme: ThemeLight}},
		{name: "keeps gruvbox", in: Settings{Language: LanguageEnglish, Theme: ThemeGruvboxDark}, want: Settings{Language: LanguageEnglish, Theme: ThemeGruvboxDark}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := tt.in.WithDefaults(); got != tt.want {
				t.Fatalf("WithDefaults() = %+v, want %+v", got, tt.want)
			}
		})
	}
}
