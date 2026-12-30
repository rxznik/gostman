// Package wails exposes application services to the user interface.
package wails

import (
	"context"
	"fmt"

	"github.com/rxznik/gostman/internal/domain"
)

// Settings is the form of application settings exchanged with the interface.
type Settings struct {
	Language string `json:"language"`
	Theme    string `json:"theme"`
}

func toSettings(s domain.Settings) Settings {
	return Settings{Language: string(s.Language), Theme: string(s.Theme)}
}

func (s Settings) toDomain() domain.Settings {
	return domain.Settings{Language: domain.Language(s.Language), Theme: domain.Theme(s.Theme)}
}

type settingsUsecase interface {
	Get(ctx context.Context) (domain.Settings, error)
	Update(ctx context.Context, settings domain.Settings) (domain.Settings, error)
}

// SettingsService is bound to the interface.
type SettingsService struct {
	usecase settingsUsecase
}

func NewSettingsService(usecase settingsUsecase) *SettingsService {
	return &SettingsService{usecase: usecase}
}

func (s *SettingsService) Get(ctx context.Context) (Settings, error) {
	settings, err := s.usecase.Get(ctx)
	if err != nil {
		return Settings{}, fmt.Errorf("get settings: %w", err)
	}
	return toSettings(settings), nil
}

func (s *SettingsService) Update(ctx context.Context, settings Settings) (Settings, error) {
	updated, err := s.usecase.Update(ctx, settings.toDomain())
	if err != nil {
		return Settings{}, fmt.Errorf("update settings: %w", err)
	}
	return toSettings(updated), nil
}
