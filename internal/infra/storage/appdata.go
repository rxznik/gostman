// Package storage keeps application data on the local disk.
package storage

import (
	"fmt"
	"os"
	"path/filepath"
)

// AppDataDir returns the per-user directory for application data.
func AppDataDir() (string, error) {
	base, err := os.UserConfigDir()
	if err != nil {
		return "", fmt.Errorf("find user config directory: %w", err)
	}
	return filepath.Join(base, "gostman"), nil
}
