// Package app wires the components together and runs the Wails application.
package app

import (
	"fmt"
	"io/fs"

	"github.com/wailsapp/wails/v3/pkg/application"

	"github.com/rxznik/gostman/internal/delivery/wails"
	"github.com/rxznik/gostman/internal/infra/storage"
	"github.com/rxznik/gostman/internal/usecase"
)

type services struct {
	settings *wails.SettingsService
}

func newServices(dataDir string) services {
	settings := usecase.NewSettingsService(storage.NewSettingsStore(dataDir))
	return services{settings: wails.NewSettingsService(settings)}
}

// Run starts the desktop application and blocks until it exits.
func Run(assets fs.FS) error {
	dataDir, err := storage.AppDataDir()
	if err != nil {
		return fmt.Errorf("locate application data: %w", err)
	}
	svc := newServices(dataDir)

	app := application.New(application.Options{
		Name:        "gostman",
		Description: "Desktop API client",
		Services: []application.Service{
			application.NewService(svc.settings),
		},
		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
		Mac: application.MacOptions{
			ApplicationShouldTerminateAfterLastWindowClosed: true,
		},
	})

	app.Window.NewWithOptions(application.WebviewWindowOptions{
		Title:            "gostman",
		Width:            1280,
		Height:           800,
		MinWidth:         900,
		MinHeight:        560,
		BackgroundColour: application.NewRGB(0x1e, 0x1f, 0x24),
		URL:              "/",
	})

	if err := app.Run(); err != nil {
		return fmt.Errorf("run application: %w", err)
	}
	return nil
}
