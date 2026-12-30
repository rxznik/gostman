package frontend

import (
	"io/fs"
	"testing"
)

func TestAssets(t *testing.T) {
	assets, err := Assets()
	if err != nil {
		t.Fatalf("Assets() error = %v", err)
	}
	if _, err := fs.Stat(assets, ".gitkeep"); err != nil {
		t.Fatalf("Assets() is not rooted at dist: %v", err)
	}
}
