SHELL := /bin/bash

.PHONY: all clean pdf docker-pdf

DOC := report

all: pdf

pdf:
	@if command -v latexmk >/dev/null 2>&1; then \
	  echo "Building with latexmk..."; \
	  latexmk -pdf -interaction=nonstopmode $(DOC).tex; \
	elif command -v pdflatex >/dev/null 2>&1; then \
	  echo "Building with pdflatex (twice)..."; \
	  pdflatex -interaction=nonstopmode $(DOC).tex || true; \
	  pdflatex -interaction=nonstopmode $(DOC).tex; \
	else \
	  $(MAKE) docker-pdf; \
	fi

# Convenience target to build the executive-friendly version
pdf-exec:
	@$(MAKE) pdf DOC=report_executive

docker-pdf:
	@echo "Attempting to build using Docker (texlive/full)..."; \
	if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then \
	  docker run --rm -u $$(id -u):$$(id -g) -v $$PWD:/work -w /work texlive/texlive:latest sh -lc "latexmk -pdf -interaction=nonstopmode $(DOC).tex" || \
	  docker run --rm -u $$(id -u):$$(id -g) -v $$PWD:/work -w /work pandoc/latex sh -lc "pdflatex -interaction=nonstopmode $(DOC).tex && pdflatex -interaction=nonstopmode $(DOC).tex"; \
	else \
	  echo "Docker is not available or the daemon is not running. Please install a LaTeX toolchain (latexmk/pdflatex) or start Docker."; \
	  exit 2; \
	fi

clean:
	@rm -f $(DOC).aux $(DOC).bbl $(DOC).blg $(DOC).fdb_latexmk $(DOC).fls $(DOC).log $(DOC).out $(DOC).toc $(DOC).pdf