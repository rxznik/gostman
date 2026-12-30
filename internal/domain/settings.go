// Package domain contains the core entities and rules of gostman.
package domain

import (
	"errors"
	"fmt"
)

// Language is the user interface language.
type Language string

const (
	LanguageRussian Language = "ru"
	LanguageEnglish Language = "en"
)

// Theme is the user interface colour theme.
type Theme string

const (
	ThemeDark        Theme = "dark"
	ThemeLight       Theme = "light"
	ThemeDracula     Theme = "dracula"
	ThemeAyuDark     Theme = "ayu-dark"
	ThemeGruvboxDark Theme = "gruvbox-dark"
)

var (
	ErrInvalidLanguage = errors.New("invalid language")
	ErrInvalidTheme    = errors.New("invalid theme")
)

func (l Language) valid() bool {
	switch l {
	case LanguageRussian, LanguageEnglish:
		return true
	}
	return false
}

func (t Theme) valid() bool {
	switch t {
	case ThemeDark, ThemeLight, ThemeDracula, ThemeAyuDark, ThemeGruvboxDark:
		return true
	}
	return false
}

// Settings are the application preferences kept between launches.
type Settings struct {
	Language Language
	Theme    Theme
}

// DefaultSettings returns the settings used on the first launch.
func DefaultSettings() Settings {
	return Settings{Language: LanguageRussian, Theme: ThemeDark}
}

// Validate reports whether every setting has a supported value.
func (s Settings) Validate() error {
	if !s.Language.valid() {
		return fmt.Errorf("%w: %q", ErrInvalidLanguage, s.Language)
	}
	if !s.Theme.valid() {
		return fmt.Errorf("%w: %q", ErrInvalidTheme, s.Theme)
	}
	return nil
}

// WithDefaults replaces unsupported values with their defaults.
func (s Settings) WithDefaults() Settings {
	d := DefaultSettings()
	if !s.Language.valid() {
		s.Language = d.Language
	}
	if !s.Theme.valid() {
		s.Theme = d.Theme
	}
	return s
}
