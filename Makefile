.PHONY: verify paper
verify:
	node code/verify-demo.cjs
	node code/verify-embedding.cjs

paper:
	@set -eu; dir=$$(mktemp -d); trap 'rm -rf "$$dir"' EXIT; \
	export SOURCE_DATE_EPOCH=1796256000 FORCE_SOURCE_DATE=1 TZ=UTC; \
	for pass in 1 2; do pdflatex -halt-on-error -interaction=batchmode -output-directory="$$dir" paper/main.tex || { cat "$$dir/main.log"; exit 1; }; done; \
	if grep -E 'undefined (references|citations)|Overfull' "$$dir/main.log"; then exit 1; fi; \
	cp "$$dir/main.pdf" paper/main.pdf
