# Local candidate audit, 3 December 2026

Jeffery Kline authorized the some-host comparison and the local audit and freeze for v0.1.0. Three read-only OpenAI Codex reviewers examined the mathematics, sources and implementation. The coordinator checked the dispositions against the assembled paper. This is internal AI review. Independent expert review and historical priority remain open.

| Scope | Finding | Disposition |
| --- | --- | --- |
| Assembled mathematical argument | The square-root recursion, tail estimate, deterministic charges, embedding lower count and its counterexample, Sylvester rank obstruction and Paley border argument hold in their stated ranges. The fully specified specialization uses the logarithm of a logarithm. | Added the explicit domain n ≥ 2 for that specialization. The stable-rank theorem includes order one in its formulation and states its own sufficient condition. |
| Historical comparison | Seberry and Mitrouli explicitly attribute their Theorem 2 to Warwick de Launey. Craigen gives the product of the two least qualifying Hadamard orders. W. D. Wallis published the earlier square case in binary notation. | Section 3 cites all three sources and derives the strict square bound from Sylvester orders. The README describes related induced-counting results without limiting all of them to fixed targets, and the source record uses the total vertex count in Lee’s theorem. Section 3 names which result supplies a host depending on the pattern and which allows the host to be fixed in advance. [Source comparison](graph-priority.md) |
| Implementation and interactive example | The checker executes the shipped demo script and independently enumerates injections. A reviewer separately exercised all 31 matches and 186 trace views, both wraparounds, the first static displays and their signs. Both search algorithms agree with the constructions in the paper. | The verification target runs both checkers. Corrected the earlier stable-rank review’s description of subsequent editorial changes. [Verification](../VERIFICATION.md) |
| Reading copy and metadata | The revised note fits four pages. Rendered-page inspection covered the title and historical comparison. PDF text extraction preserves the author name, ligatures and cited names. The PDF uses embedded Type 1 fonts. The GitHub preview recognized all 14 inline math spans in the README. | The [verification record](../VERIFICATION.md) pins the compiled PDF. Citation metadata describe the local candidate and intended repository. |

The local comparison uses fully specified square inputs for the quadratic bound and an upper bound on prescribed signs per column for the uniform theorem. The latter applies to any supplied Hadamard host satisfying the size condition. It asserts no new ordinary Hadamard orders.

## Revised candidate v0.1.0-rc.2

The author approved the five-page draft on 3 December 2026. The coordinator compared the revised abstract, definitions, theorem statement and README with the first candidate. The revised definition of embedding requires exact agreement at each prescribed position. The rectangular threshold, deletion hypothesis, Sylvester range and normalization of the Paley example agree with the proofs. The TeX from the first proof through the bibliography is byte-identical to rc.1, as are the code, demo and Makefile.

Both checkers passed, and visual inspection covered the five-page reading copy. GitHub’s Markdown preview changed TeX spacing into commas in several README formulas. Explicit multiplication and a TeX inequality in the README preserve all 27 formulas exactly in the renderer. The [verification record](../VERIFICATION.md) pins the approved reading copy.

## Revised candidate v0.1.0-rc.3

The only manuscript changes from rc.2 are two sentences in §3. Seberry and Mitrouli’s Question 1 asks for a bound in a Sylvester host. A D-optimal sign matrix is nonsingular, so its columns meet the distinctness hypothesis in Banica–Nechita–Schlenker, Proposition 2.2. Their bound is a Sylvester host of order $2^m$. Substitution of $s=w=m$ in Theorem 1 gives the stated guarantee for every Hadamard host of order at least $16m2^m$. Both cited sources already appear in the bibliography. [Question 1](https://documents.uow.edu.au/~jennie/WEBPDF/2010_06.pdf#page=6) · [Proposition 2.2](https://arxiv.org/pdf/1311.0764#page=5)

The coordinator checked the typeset comparison on page 4, the references, and the five-page count. Both checkers passed. All 27 README formulas match the verified rc.2 rendering.

## Revised candidate v0.1.0-rc.4

The coordinator checked the direction of the order bound against the example following Question 1. In §2.4 the authors describe testing one representative of every Hadamard equivalence class at orders 12, 16, 20, 24 and 28. For order-five designs, Table 1 reports counts of 1, 5, 3, 60 and 487, respectively, matching the number of classes at each order. Recognition by maximal determinant allows equivalent copies of the design. The revised §3 gives the explicit every-host threshold 2560 for exact signs. [Source, Table 1 and Question 1](https://documents.uow.edu.au/~jennie/WEBPDF/2010_06.pdf#page=5)

The manuscript diff is confined to §3. The prior checks of the abstract, README formulas, proofs and algorithms still apply. The README prose is identical to rc.3. The local verifier ran both Node.js checkers and inspected the two affected PDF pages.
