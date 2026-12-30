package storage

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"sync"

	"github.com/rxznik/gostman/internal/domain"
	"github.com/rxznik/gostman/internal/usecase"
)

const settingsFile = "settings.json"

type settingsRecord struct {
	Language string `json:"language"`
	Theme    string `json:"theme"`
}

// SettingsStore keeps settings in a JSON file inside the data directory.
type SettingsStore struct {
	dir string
	mu  sync.Mutex
}

var _ usecase.SettingsRepository = (*SettingsStore)(nil)

func NewSettingsStore(dir string) *SettingsStore {
	return &SettingsStore{dir: dir}
}

func (s *SettingsStore) path() string {
	return filepath.Join(s.dir, settingsFile)
}

func (s *SettingsStore) Load(ctx context.Context) (domain.Settings, error) {
	if err := ctx.Err(); err != nil {
		return domain.Settings{}, fmt.Errorf("read settings: %w", err)
	}
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := os.ReadFile(s.path())
	if errors.Is(err, fs.ErrNotExist) {
		return domain.Settings{}, fmt.Errorf("read settings: %w", usecase.ErrSettingsNotFound)
	}
	if err != nil {
		return domain.Settings{}, fmt.Errorf("read settings: %w", err)
	}
	var rec settingsRecord
	if err := json.Unmarshal(data, &rec); err != nil {
		return domain.Settings{}, fmt.Errorf("decode settings: %w", err)
	}
	return domain.Settings{Language: domain.Language(rec.Language), Theme: domain.Theme(rec.Theme)}, nil
}

func (s *SettingsStore) Save(ctx context.Context, settings domain.Settings) error {
	if err := ctx.Err(); err != nil {
		return fmt.Errorf("write settings: %w", err)
	}
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := json.MarshalIndent(settingsRecord{Language: string(settings.Language), Theme: string(settings.Theme)}, "", "  ")
	if err != nil {
		return fmt.Errorf("encode settings: %w", err)
	}
	if err := os.MkdirAll(s.dir, 0o700); err != nil {
		return fmt.Errorf("create data directory: %w", err)
	}
	if err := writeFileAtomic(s.path(), append(data, '\n')); err != nil {
		return fmt.Errorf("write settings: %w", err)
	}
	return nil
}

// writeFileAtomic replaces path through a temporary file in the same directory.
func writeFileAtomic(path string, data []byte) (err error) {
	tmp, err := os.CreateTemp(filepath.Dir(path), ".tmp-*")
	if err != nil {
		return fmt.Errorf("create temporary file: %w", err)
	}
	defer func() {
		if err != nil {
			_ = tmp.Close()
			_ = os.Remove(tmp.Name())
		}
	}()
	if _, err := tmp.Write(data); err != nil {
		return fmt.Errorf("write temporary file: %w", err)
	}
	if err := tmp.Sync(); err != nil {
		return fmt.Errorf("sync temporary file: %w", err)
	}
	if err := tmp.Close(); err != nil {
		return fmt.Errorf("close temporary file: %w", err)
	}
	if err := os.Rename(tmp.Name(), path); err != nil {
		return fmt.Errorf("replace file: %w", err)
	}
	return nil
}
