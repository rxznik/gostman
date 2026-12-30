// Package usecase contains the application scenarios of gostman.
package usecase

import (
	"context"
	"errors"
	"fmt"

	"github.com/rxznik/gostman/internal/domain"
)

// ErrSettingsNotFound means that no settings have been saved yet.
var ErrSettingsNotFound = errors.New("settings not found")

// SettingsRepository stores application settings.
type SettingsRepository interface {
	Load(ctx context.Context) (domain.Settings, error)
	Save(ctx context.Context, settings domain.Settings) error
}

// SettingsService reads and changes application settings.
type SettingsService struct {
	repo SettingsRepository
}

func NewSettingsService(repo SettingsRepository) *SettingsService {
	return &SettingsService{repo: repo}
}

// Get returns the saved settings, or the defaults when none are saved.
func (s *SettingsService) Get(ctx context.Context) (domain.Settings, error) {
	settings, err := s.repo.Load(ctx)
	if errors.Is(err, ErrSettingsNotFound) {
		return domain.DefaultSettings(), nil
	}
	if err != nil {
		return domain.Settings{}, fmt.Errorf("load settings: %w", err)
	}
	return settings.WithDefaults(), nil
}

// Update validates and saves new settings.
func (s *SettingsService) Update(ctx context.Context, settings domain.Settings) (domain.Settings, error) {
	if err := settings.Validate(); err != nil {
		return domain.Settings{}, fmt.Errorf("validate settings: %w", err)
	}
	if err := s.repo.Save(ctx, settings); err != nil {
		return domain.Settings{}, fmt.Errorf("save settings: %w", err)
	}
	return settings, nil
}
