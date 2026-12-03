# Sparse sign patterns in ordinary Hadamard matrices

Jeffery Kline

**Status: version 0.1.0 admitted 2026-12-03.** The archive has been verified. Independent expert review is pending.

[![Version DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24802862.svg)](https://doi.org/10.5281/zenodo.24802862)

[Release v0.1.0](https://github.com/jeff-kline/ordinary-hadamard-sparse-patterns/releases/tag/v0.1.0) · [All versions](https://doi.org/10.5281/zenodo.24802861) · [Site entry](https://jeff-kline.github.io/#project-ordinary-hadamard-sparse-patterns)

A Hadamard matrix is a square matrix of $\pm1$ entries whose rows are mutually orthogonal. Draw an $s\times s$ grid and write $+1$ or $-1$ in some of its cells, at most $w$ in each column, leaving the rest blank. Every Hadamard matrix of order $n\ge16s\cdot 2^w$ has $s$ rows and $s$ columns which, taken in a suitable order, form a submatrix that agrees with the grid at every sign. No entry of the Hadamard matrix is changed. For fixed $w$, the side $s$ can therefore grow in proportion to $n$.

The same conclusion holds in any rectangular $\pm1$ matrix whose stable rank is at least $16s\cdot 2^w$. In particular, you may delete any rows and columns of a Hadamard matrix of order $h$. The guarantee still holds if the remaining $N\times n$ block has $Nn\ge16hs\cdot 2^w$. A randomized algorithm and a deterministic polynomial-time algorithm find the rows and columns. The bound is close to best possible: for $1\le w\le s/2$, some grids need order at least $(s-w)2^w$ in Sylvester matrices, within a factor of $32$ of the sufficient bound.

## What is new

Frankl, Rödl and Wilson counted how often a fixed, fully specified sign pattern occurs in a Hadamard matrix. Appendix A.2 of the earlier modular Hadamard paper placed a sparse pattern in an ordinary Hadamard matrix after changing the signs of some rows. [Earlier construction, Appendix A.2](https://doi.org/10.5281/zenodo.24787793)

- The main theorem is an explicit bound for patterns whose side grows with the order. The bound depends on the side of the pattern and the maximum number of prescribed signs in a column. A row may be fully specified. It holds in every Hadamard matrix of the given order, and no signs are changed.
- The stable rank of an $N\times n$ sign matrix is $Nn$ divided by the square of its largest singular value. The theorem holds whenever the stable rank is at least $16s\cdot 2^w$, which extends it to rectangular pieces of Hadamard matrices. Under that hypothesis the randomized algorithm needs fewer than 3.24 trials on average.
- In Sylvester matrices, a pattern with repeated columns needs a host within a factor of 32 of the sufficient bound when $1\le w\le s/2$. For normalized Paley type-I matrices the paper re-derives a similar obstruction, over a narrower range, from classical character-sum estimates.
- For a fully specified square ($w=s$), the sufficient condition is $16s\cdot 2^s\le n$. The Sylvester obstruction needs $w\lt s$, so the paper leaves sharpness at $w=s$ open.

Related graph theorems count induced copies in particular size ranges, or embed growing targets with a degree bound on one side but prescribe edges only. The bounded search found no statement of this stable-rank guarantee with both signs prescribed. Historical priority remains open. [Spectral and jumbled-graph comparison](audit/spectral-priority.md) · [Hadamard and design literature](audit/graph-priority.md)

## Earlier work on choosing the host

Seberry and Mitrouli credit Warwick de Launey with the result that every sign matrix occurs in some Hadamard matrix. Craigen gives a quadratic bound on the order of a host one can choose for a full sign square. Here the host can be fixed before the pattern is specified. [Seberry and Mitrouli, Theorem 2](https://documents.uow.edu.au/~jennie/WEBPDF/2010_06.pdf#page=6) · [Craigen](https://doi.org/10.1080/03081089108818059)

## Paper and example

[Read the paper](paper/main.pdf) · [TeX source](paper/main.tex) · [Try the order-8 demo](https://jeff-kline.github.io/demos/ordinary-hadamard-sparse-patterns/) · [Worked example](demo/matrix-walkthrough.png)

The demonstration places six prescribed signs in the order-eight Sylvester matrix. It cycles through all 31 matches with both index triples increasing. Under the paper’s convention the same pattern has 1,680 ordered embeddings.

Run `make verify` with Node.js to reproduce both counts and exercise the randomized and deterministic algorithms on square, tall, wide and truncated hosts. [Algorithms](code/embedding.cjs) Run `make paper` with pdfLaTeX to rebuild the paper. The theorem has had internal AI proof review. [Proof review](audit/proof-review.md)

[Review of the stable-rank theorem, algorithms and count](audit/stable-rank-review.md)

[Verification instructions](VERIFICATION.md) · [Release status](ADMISSION.md) · [Corrections](CORRECTIONS.md)

## Citation

Jeffery Kline, *Sparse sign patterns in ordinary Hadamard matrices*, version 0.1.0, [doi:10.5281/zenodo.24802862](https://doi.org/10.5281/zenodo.24802862). See the [citation metadata](CITATION.cff) and [correction policy](CORRECTIONS.md).
