// Command gostman starts the gostman desktop application.
package main

import (
	"log"

	"github.com/rxznik/gostman/frontend"
	"github.com/rxznik/gostman/internal/app"
)

func main() {
	assets, err := frontend.Assets()
	if err != nil {
		log.Fatal(err)
	}
	if err := app.Run(assets); err != nil {
		log.Fatal(err)
	}
}
