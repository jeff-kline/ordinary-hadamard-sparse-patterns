# Spectral and jumbled-graph literature

Bounded source check, 3 December 2026, by Codex. The question was whether a known embedding theorem implies the following statement, including its dependence on the number of prescriptions per column. An explicitly given rectangular sign matrix of stable rank at least $16s2^w$ contains each square pattern of side $s$ with at most $w$ prescribed signs per column. Both signs can occur in one column. Each side uses its own injection. A single pattern row may meet all $s$ columns.

## Which graph condition the proof uses

Write $A=2B-J$, where $B$ is the bipartite adjacency matrix. For any sets of rows $U$ and columns $T$, Cauchy–Schwarz gives
$$
|e(U,T)-|U||T|/2|\le (\|A\|_{\rm op}/2)\sqrt{|U||T|}.
$$
Thus the spectral hypothesis implies bipartite jumbledness relative to density one half. The proof uses the stronger input $\|A\mathbf 1_T\|_2^2\le\|A\|_{\rm op}^2|T|$, a bound on the sum of the squared row discrepancies. An inverse mixing argument would need its own constants and hypotheses. Bilu and Linial's converse for symmetric matrices illustrates the logarithmic loss possible in passing from cut estimates to a spectral estimate. [Bilu and Linial](https://arxiv.org/abs/math/0312022)

## Comparisons

| Source | What it supplies | Relevant distinction |
| --- | --- | --- |
| [Thomason, *Pseudo-random graphs*](https://www.sciencedirect.com/science/article/pii/S0304020808730639) and [Chung, Graham and Wilson, Theorem 1](https://mathweb.ucsd.edu/~ronspubs/89_05_quasi_graphs.pdf) | Discrepancy and quasirandomness provide the historical framework. Chung–Graham–Wilson's property P1 counts each fixed induced graph asymptotically along a graph sequence. | The side $s$ here may grow linearly with the stable rank for fixed $w$. A limit for each fixed graph gives no such uniform range by itself. |
| [Conlon, Fox and Zhao, Theorems 9.2 and 9.4](https://www.its.caltech.edu/~dconlon/sparse_counting.pdf#page=59) | Theorem 9.2 counts strongly induced copies with a fixed target graph and target-dependent parameters. Theorem 9.4 supplies a chosen induced Ramsey host for growing targets of bounded maximum degree. | The matrix statement applies in each qualifying host and permits unbounded degree on the row side. A one-sided *counting* lemma in this source gives a lower estimate for the count. |
| [Lee, Theorem 1.3](https://annals.math.princeton.edu/wp-content/uploads/annals-v185-n3-p02-p.pdf#page=4) | An edge-density theorem for growing bipartite patterns with a degree bound $d$ on one side, at a host size proportional to $\alpha^{-d}$ times the target vertex count under the theorem's hypotheses. At density one half this already gives the $2^d$ scale. | An edge-preserving injection can send a nonedge to an edge. Consider a rectangular sign matrix with half its columns constant positive and half constant negative. It has density one half and cannot realize even a single mixed-sign column under part-preserving injections. Its stable rank is one. |
| [Embedding edge-colored graphs in expanders with roll-back](https://arxiv.org/abs/2501.14286) | Near-spanning embeddings can respect prescribed edge colours in a pseudorandom family. The subdivision application allows almost the full host order. | The application requires subdivisions of complete graphs with sufficient distance between branch vertices. An arbitrary column-sparse pattern need not have this form. |
| [Allen et al., *Blow-up lemmas for sparse graphs*](https://arxiv.org/abs/1612.00622) | Large bounded-degree graphs embed under appropriate pseudorandomness and regularity hypotheses. | A maximum-degree bound on the entire target excludes a fully prescribed row at fixed column degree. |

The Hadamard-specific second-moment argument has a direct precedent in Frankl–Rödl–Wilson, Lemma 3.3. The growing-target and induced claims in that paper, and the earlier modular-paper construction, are compared separately. [Earlier source comparison](graph-priority.md)

## Priority judgment

The search covered jumbled and quasirandom graphs, induced counting in spectral hosts, two-colour and edge-coloured embeddings, and growing bipartite targets with degrees bounded on one side. The closest sources account separately for the exponential scale, induced signs, or growing coloured targets with restricted structure. I found no statement in the sources checked that gives all of the stated sign constraints, the one-sided degree condition, and the explicit linear dependence on stable rank. An indirect deduction or a result using other terminology remains possible. The paper describes an explicit refinement and credits the earlier second-moment and character-sum arguments. The Sylvester comparison concerns worst-case square hosts.
