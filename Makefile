PORT ?= 4173
NPM ?= npm

.DEFAULT_GOAL := help
.PHONY: help setup dev build serve preview test test-unit test-e2e check clean

help:
	@printf '\n'
	@printf '  Family File\n'
	@printf '  -----------\n\n'
	@printf '  make setup       Install Node tools and the test browser (first time)\n'
	@printf '  make dev         Start the live-reload server on http://localhost:%s\n' '$(PORT)'
	@printf '  make build       Build the site into dist/\n'
	@printf '  make serve       Build, then serve dist/ on http://localhost:%s\n' '$(PORT)'
	@printf '  make test        Run unit tests, then browser tests\n'
	@printf '  make test-unit   Run unit tests only (fast)\n'
	@printf '  make test-e2e    Run Playwright browser tests only\n'
	@printf '  make check       Run all tests before you publish\n'
	@printf '  make clean       Move build and test output to .trash\n\n'
	@printf '  Options:  PORT=%s  NPM=%s\n\n' '$(PORT)' '$(NPM)'

setup:
	@command -v $(NPM) >/dev/null 2>&1 || { \
		printf '\n  Node.js is missing.\n  Install Node 20 or newer from https://nodejs.org, then run make setup again.\n\n'; \
		exit 1; \
	}
	@printf '\n  Step 1 of 2: installing Node packages.\n'
	@printf '  This takes a minute on the first run.\n\n'
	@$(NPM) install --no-audit --no-fund
	@printf '\n  Step 2 of 2: installing the Chromium test browser.\n\n'
	@$(NPM) run test:e2e:install
	@printf '\n  Setup complete. Run "make dev" to preview the page.\n\n'

dev:
	@printf '\n  Starting the live-reload server on http://localhost:%s\n' '$(PORT)'
	@printf '  Press Ctrl+C to stop.\n\n'
	@$(NPM) run dev -- --port $(PORT)

build:
	@printf '\n  Building the site into dist/\n\n'
	@$(NPM) run build
	@printf '\n  Build complete. Publish the dist/ folder.\n\n'

serve: build
	@printf '\n  Serving dist/ on http://localhost:%s\n' '$(PORT)'
	@printf '  Press Ctrl+C to stop.\n\n'
	@$(NPM) run preview -- --port $(PORT)

test:
	@printf '\n  Running all tests\n\n'
	@$(MAKE) --no-print-directory test-unit
	@$(MAKE) --no-print-directory test-e2e
	@printf '\n  All tests passed.\n\n'

test-unit:
	@printf '  Unit tests: schema, storage, summary, progress, components.\n\n'
	@$(NPM) run --silent test:unit
	@printf '\n  Unit tests passed.\n'

test-e2e:
	@printf '  Browser tests: form entry, saving, print view, import and export.\n'
	@printf '  The test builds the site and starts its own server on a separate port.\n\n'
	@$(NPM) run --silent test:e2e
	@printf '\n  Browser tests passed.\n'

check:
	@printf '\n  Running all tests before you publish.\n\n'
	@$(MAKE) --no-print-directory test
	@printf '  Check complete. The site is ready to publish.\n\n'

clean:
	@mkdir -p .trash
	@for d in dist test-results playwright-report; do \
		if [ -d "$$d" ]; then mv "$$d" ".trash/$$d-$$(date +%s)"; fi; \
	done
	@printf '\n  Build and test output moved to .trash.\n\n'
