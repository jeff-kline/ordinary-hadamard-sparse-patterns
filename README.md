# Sparse sign patterns in ordinary Hadamard matrices

Jeffery Kline · Local release candidate v0.1.0 · 3 December 2026

Choose any ordinary Hadamard matrix of order $n$. If $n\ge16s2^w$, its rows and columns can be selected and ordered to match any square pattern of side $s$ with at most $w$ signs specified in each column. Every selected entry keeps its original sign. For fixed $w$, the side of the pattern can grow in proportion to the order of the matrix. A deterministic algorithm finds the indices. The same theorem applies to a rectangular sign matrix when its stable rank is at least $16s2^w$. From a Hadamard matrix of order $h$, you can delete any rows and columns and still have the guarantee if the rectangle you keep has at least $16hs2^w$ entries.

## What is new

Frankl, Rödl and Wilson counted occurrences of fixed sign patterns in Hadamard matrices. An earlier modular Hadamard construction used row switches to place a sparse pattern in an ordinary host. [Earlier construction, Appendix A.2](https://doi.org/10.5281/zenodo.24787793)

- The principal result is an explicit refinement for patterns of growing side. The bound depends on how many signs a column prescribes, even if a row prescribes all its signs. The proof works in every given host without row or column switches.
- For an $N$ by $n$ sign matrix, the stable rank is $Nn$ divided by the square of its largest singular value. This extends the theorem to rectangular pieces of Hadamard matrices. The randomized algorithm needs fewer than 3.24 trials on average under the theorem’s hypothesis.
- A repeated-column pattern in a Sylvester matrix gives a necessary host size within a factor of 32 of the sufficient bound for $1\le w\le s/2$. The Paley example re-derives an obstruction from classical character-sum estimates over a more restricted range.
- For a fully specified square, the sufficient condition becomes $16s2^s\le n$. The Sylvester obstruction above requires $w<s$.

Related graph theorems count induced patterns in specific size ranges or embed growing targets with a degree bound on one side and prescribe edges only. The bounded search found no statement giving this stable-rank guarantee for both signs. Historical priority remains open. [Spectral and jumbled-graph comparison](audit/spectral-priority.md) · [Hadamard and design literature](audit/graph-priority.md)

## Earlier work on choosing the host

Seberry and Mitrouli credit Warwick de Launey with the result that every sign matrix occurs in some Hadamard matrix. Craigen gives a quadratic bound on the order of a host one can choose for a full sign square. Here the host can be fixed before the pattern is specified. [Seberry and Mitrouli, Theorem 2](https://documents.uow.edu.au/~jennie/WEBPDF/2010_06.pdf#page=6) · [Craigen](https://doi.org/10.1080/03081089108818059)

## Paper and example

[Read the paper](paper/main.pdf) · [TeX source](paper/main.tex) · [Interactive demonstration](demo/index.html) · [Worked example](demo/matrix-walkthrough.png)

The demonstration places six prescribed signs in the order-eight Sylvester matrix. It cycles through all 31 matches with both index triples increasing. Under the paper’s convention the same pattern has 1,680 ordered embeddings.

Run `make verify` with Node.js to reproduce both counts and exercise the randomized and deterministic algorithms on square, tall, wide and truncated hosts. [Algorithms](code/embedding.cjs) Run `make paper` with pdfLaTeX to rebuild the paper. The theorem has had internal AI proof review. Independent expert review is pending. [Proof review](audit/proof-review.md)

[Review of the stable-rank theorem, algorithms and count](audit/stable-rank-review.md)

[Verification instructions](VERIFICATION.md) · [Release status](ADMISSION.md) · [Corrections](CORRECTIONS.md)
