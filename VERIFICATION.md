# Reproduce the paper and checks

Run these commands in the project root with Node.js, GNU Make or a compatible Make, and pdfLaTeX.

```sh
make verify
make paper
```

The first command runs both scripts. The demo checker counts 31 embeddings with increasing row and column indices, 1,680 ordered embeddings, and 210 viable ordered row triples among 336. The algorithm checker tests square, tall, wide and doubly truncated hosts, checks each returned witness, and includes a rejected random trial. [Demo checker](code/verify-demo.cjs) · [Algorithm checker](code/verify-embedding.cjs)

The second command rebuilds the five-page PDF from TeX with fixed time settings. The build checks for unresolved references, unresolved citations and overfull boxes. A repeat local build on 3 December 2026 produced an identical PDF. [Paper source](paper/main.tex) · [Compiled paper](paper/main.pdf)

The finite examples exercise the code and its counting conventions. The general guarantee and the worst-case obstruction are proved in the paper. [Proof review](audit/proof-review.md) · [Algorithm and stable-rank review](audit/stable-rank-review.md)

The archived edition used Node.js v24.22.3, GNU Make 3.81 and pdfTeX 1.40.22 (TeX Live 2021). Its tagged PDF has SHA-256 `8bf8f4bdbdc0041790b903c03ff2f57c10b58960ad51d5e6a6e5fb7a593e437b`. The [SHA-256 manifest](MANIFEST.sha256) also pins both checkers, their implementation and the interactive demo. From a clean extraction, run `shasum -a 256 -c MANIFEST.sha256` after rebuilding to verify that the regenerated PDF matches the copy in that checkout.

The postpublication reading copy includes the version DOI on the title page. Its SHA-256 is `3317f7b12451272e4c27a0acf62527511da9cdf05130ba85cb1a65a4ac41a467`. The archive comparison and its checksums are recorded in the [admission record](ADMISSION.md).
