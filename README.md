# Nonexistence of the forty-vertex type-II association scheme

[![Exact diagnostic](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/type-II-order-40-nonexistence/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24719984-blue)](https://doi.org/10.5281/zenodo.24719984)

The type-II scheme with ten teams of four does not exist, even in a rational matrix relaxation. A skew restriction on team-sum-zero vectors forces a nonsquare determinant, contrary to the Pfaffian identity. The same calculation supplies a square-ratio condition for other team sizes.

[Paper](paper/main.pdf) · [Proof](proof/PROOF.md) · [Original question](https://arxiv.org/pdf/2603.20989v2#page=43) · [Literature review](audits/LITERATURE.md)

## Illustrated example

![Animated mathematical illustration](figures/guide.gif)

[Interactive guide](figures/guide.html)

One team is a square of four coordinate sites. Each sign pattern has two positive and two negative entries. The three sign patterns are orthogonal, and each is perpendicular to the constant team vector.

## Verification

Lean checks the team-size-four rational-basis orthogonality and the divisibility of integer squares at the prime three. [Reproducibility](REPRODUCIBILITY.md) · [Evidence](CLAIMS_EVIDENCE_MATRIX.md) · [Status](STATUS.md)
