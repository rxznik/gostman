package storage

import (
	"os"
	"path/filepath"
	"runtime"
	"testing"
)

func TestAppDataDir(t *testing.T) {
	home := t.TempDir()
	tests := []struct {
		name string
		env  map[string]string
		want string
	}{
		{
			name: "uses the user config directory",
			env: map[string]string{
				"HOME":            home,
				"XDG_CONFIG_HOME": filepath.Join(home, "xdg"),
				"AppData":         filepath.Join(home, "appdata"),
			},
			want: map[string]string{
				"darwin":  filepath.Join(home, "Library", "Application Support", "gostman"),
				"windows": filepath.Join(home, "appdata", "gostman"),
			}[runtime.GOOS],
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			for k, v := range tt.env {
				t.Setenv(k, v)
			}
			want := tt.want
			if want == "" {
				want = filepath.Join(home, "xdg", "gostman")
			}
			got, err := AppDataDir()
			if err != nil {
				t.Fatalf("AppDataDir() error = %v", err)
			}
			if got != want {
				t.Fatalf("AppDataDir() = %q, want %q", got, want)
			}
			if _, err := os.Stat(got); !os.IsNotExist(err) {
				t.Fatalf("AppDataDir() should not create the directory, stat error = %v", err)
			}
		})
	}
}

func TestAppDataDirMissingHome(t *testing.T) {
	for _, k := range []string{"HOME", "XDG_CONFIG_HOME", "AppData"} {
		t.Setenv(k, "")
	}
	if _, err := AppDataDir(); err == nil {
		t.Fatal("AppDataDir() error = nil, want error")
	}
}
