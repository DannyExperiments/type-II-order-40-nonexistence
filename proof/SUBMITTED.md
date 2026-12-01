# Q4363: nonexistence of the 40-vertex type-II scheme

**Exact source.** Akihiro Higashitani and Hirotake Kurihara, *Imprimitive association schemes and elimination theory*, [arXiv:2603.20989v2, Problem 8.3, printed/PDF p.43](https://arxiv.org/pdf/2603.20989v2#page=43): “Determine whether such a type 2 scheme exists.” Here the parameters are four vertices per team and ten teams. This is the same problem as in [Leif K. Jørgensen's manuscript, §5, p.14](https://people.math.aau.dk/~leif/research/scheme3article.pdf#page=14); his equations (1)–(4) and Theorem 6 give the matrix conditions below. See also the [pinned catalog entry](https://github.com/10m-u/open-problems-catalog/blob/ca8d4d44ba3db527f19f28928c240168f545ecfe/problems/mathematics/combinatorics-graph-theory-part-3.md#q4363).

**Answer: no.** Write I and J for the 40-by-40 identity and all-ones matrices, B=I₁₀⊗J₄, and C=B−I. There is no rational 40-by-40 matrix A with A+Aᵀ=J−B, AJ=JA=18J, and A²=8(A+Aᵀ)+12C. In particular there is no adjacency matrix of the required scheme.

## 1. Compute the skew part on the team-sum-zero subspace

Let K=A+Aᵀ=J−B and S=A−Aᵀ. Regularity gives SJ=JS=0. Since A² is symmetric, expanding (K+S)²=(K−S)² yields KS+SK=0, so BS+SB=0. Multiply this last identity on the left and on the right by B and subtract. As B²=4B, this gives BS=SB, and hence BS=SB=0. Also J²=40J and JB=BJ=4J, so K²=32J+4B. Thus
```
S² = 4A² − K² = 12B − 48I.
```

Let W be the 30-dimensional rational subspace of vectors whose four coordinates in each team sum to zero. In each team choose the vectors (1,1,−1,−1)/2, (1,−1,1,−1)/2, (1,−1,−1,1)/2. Their placements in all ten teams give a rational orthonormal basis of W. The identity BS=0 shows S maps W into itself. In the indicated basis its restriction T is a rational skew-symmetric 30-by-30 matrix and T²=−48I.

## 2. Apply the alternating determinant obstruction

From T²=−48I, |det T|=48¹⁵. An even-dimensional rational skew-symmetric matrix has determinant equal to the square of its rational Pfaffian. Alternatively, for a nonsingular alternating form, split off a nonzero rational 2-by-2 block by congruence and repeat on its orthogonal complement; every block has determinant a square and a congruence changes the determinant by a square. But 48¹⁵ has 3-adic valuation 15, an odd integer. This is a contradiction.

The proof is symbolic. The accompanying replay only checks arithmetic and a positive control, not a search for A.

## 3. General restriction and first possible order

For a type-II tournament on m teams of even size r, [Jørgensen–Jones–Klin–Song, *Normally regular digraphs, association schemes and related combinatorial structures*, Theorem 4.4](https://emis.de/ft/26093#page=19) gives α=β=(m−2)r/4 cross-team two-step paths and γ=(m−1)r²/[4(r−1)] within-team two-step paths for distinct vertices. Thus A²=αK+γ(B−I), B=I_m⊗J_r. The same computation gives BS=SB=0, K²=(m−2)rJ+rB, and
```
S² = −D(I−B/r),   D = r²(m−1)/(r−1).
```
On the team-sum-zero space of dimension d=m(r−1) this is nonsingular, so d, and hence m, is even. Use the rational basis F with columns e_i−e_r for i<r in each team; now the Gram determinant is det(FᵀF)=r^m, since the team Gram matrix is I_(r−1)+J_(r−1). If R represents S on this basis then FᵀSF=(FᵀF)R is rational alternating, while |det R|=D^(d/2). The Pfaffian square condition gives that r^m D^(d/2) is a square in Q. For m≡2 mod 4, d/2 is odd and r^m is a square, so (m−1)/(r−1) must be a square. The path count γ already makes this ratio an integer: (r/2)² is coprime to r−1. If r≡0 mod 4 and m≡2 mod 4, the integer ratio is 3 modulo 4, an impossibility.

In the regime 4≤r<m, the least existing order is therefore 64. Indeed m−1 is an odd multiple of r−1, with multiplier at least 3. For r≥6 this yields mr≥r(3r−2)≥96. For r=4 the first candidate is m=10, now excluded, and the next is m=16. Existence for (m,r)=(16,4) is prior work: [Jørgensen's Theorem 9, author report §3.2.2](https://vbn.aau.dk/ws/files/16158604/R-2008-17.pdf), [published article](https://doi.org/10.1016/j.disc.2010.03.002), and the summary in the [2014 journal article, p.24 of the PDF](https://emis.de/ft/26093#page=24). This minimum is specific to 4≤r<m, not all imprimitive schemes or the equal-team-size-and-number case.

## Prior-art check and scope

Checked November 30, 2026. The arXiv record lists the April 12 revision (v2) as latest and no later journal edition was located. The source retains the 40-vertex question. Jørgensen's 2010 work excludes the regular-automorphism / Schur-ring case at 40 vertices, not arbitrary schemes; its Table 4 explicitly distinguishes those columns. The general type-II parameter and spectral results fix the squared skew eigenvalue and its multiplicity but do not themselves apply the rational Pfaffian restriction; that extra step here eliminates the exact previously feasible parameters without transitivity. Skew Bush-type Hadamard constructions and obstructions for m=r concern different parameter families. Searches for the exact 40-vertex case, type-II tournaments, and Pfaffian/determinant obstructions found no primary source giving this same unrestricted exclusion. This is not a priority or external peer-review certification.
