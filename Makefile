APP := gostman
BIN_DIR := bin
GOOS := $(shell go env GOOS)
GOARCH := $(shell go env GOARCH)
GO_PACKAGES := ./cmd/... ./internal/... ./frontend
BINDINGS := frontend/src/shared/api/bindings
WAILS_VERSION := v3.2.0
WAILS3 ?= $(if $(shell command -v wails3),wails3,go run github.com/wailsapp/wails/v3/cmd/wails3@$(WAILS_VERSION))
VITE_PORT ?= 9245

LDFLAGS := -w -s
ifeq ($(GOOS),windows)
EXE := .exe
LDFLAGS += -H windowsgui
endif
ifeq ($(GOOS),darwin)
export CGO_CFLAGS := -mmacosx-version-min=13.0
export CGO_LDFLAGS := -mmacosx-version-min=13.0
export MACOSX_DEPLOYMENT_TARGET := 13.0
endif

BINARY := $(BIN_DIR)/$(APP)$(EXE)

.PHONY: help deps bindings frontend build package run dev test test-go test-frontend check clean

help:
	@echo "make deps      install frontend dependencies"
	@echo "make run       build and run the application"
	@echo "make dev       run the application with the Vite dev server"
	@echo "make test      run Go and frontend tests"
	@echo "make check     typecheck the frontend and vet Go code"
	@echo "make build     build the production application"
	@echo "make package   build the production application and bundle it on macOS"
	@echo "make bindings  regenerate Wails bindings"
	@echo "make clean     remove build artifacts"

deps: frontend/node_modules

frontend/node_modules: frontend/package.json frontend/package-lock.json
	cd frontend && npm ci --no-fund --no-audit
	touch $@

bindings:
	$(WAILS3) generate bindings -ts -i -d $(BINDINGS) ./cmd/gostman

frontend: deps bindings
	cd frontend && npm run build

build: frontend
ifeq ($(GOOS),windows)
	$(WAILS3) generate syso -arch $(GOARCH) -icon build/windows/icon.ico -manifest build/windows/wails.exe.manifest -info build/windows/info.json -out cmd/gostman/wails_windows_$(GOARCH).syso
endif
	go build -tags production -trimpath -buildvcs=false -ldflags="$(LDFLAGS)" -o $(BINARY) ./cmd/gostman
ifeq ($(GOOS),windows)
	rm -f cmd/gostman/*.syso
endif

package: build
ifeq ($(GOOS),darwin)
	rm -rf $(BIN_DIR)/$(APP).app
	mkdir -p $(BIN_DIR)/$(APP).app/Contents/MacOS $(BIN_DIR)/$(APP).app/Contents/Resources
	cp $(BINARY) $(BIN_DIR)/$(APP).app/Contents/MacOS/
	cp build/darwin/Info.plist $(BIN_DIR)/$(APP).app/Contents/
	cp build/darwin/icons.icns $(BIN_DIR)/$(APP).app/Contents/Resources/
	xattr -cr $(BIN_DIR)/$(APP).app
	codesign --force --deep --sign - $(BIN_DIR)/$(APP).app
endif

run: build
	./$(BINARY)

dev: deps bindings
	go build -buildvcs=false -o $(BIN_DIR)/$(APP)-dev$(EXE) ./cmd/gostman
	@(cd frontend && WAILS_VITE_PORT=$(VITE_PORT) exec node node_modules/vite/bin/vite.js) & \
	vite=$$!; trap 'kill $$vite 2>/dev/null' EXIT; trap 'exit 130' INT TERM; \
	FRONTEND_DEVSERVER_URL=http://127.0.0.1:$(VITE_PORT) ./$(BIN_DIR)/$(APP)-dev$(EXE)

test: test-go test-frontend

test-go:
	go test $(GO_PACKAGES)

test-frontend: deps
	cd frontend && npm test

check: deps
	go vet $(GO_PACKAGES)
	cd frontend && npm run check

clean:
	rm -rf $(BIN_DIR)
	find frontend/dist -mindepth 1 ! -name .gitkeep -exec rm -rf {} +
