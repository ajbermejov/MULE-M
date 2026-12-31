# Four measurements of fast sodium current

These nine synthetic examples use an ideal voltage clamp at 310 K without measurement noise. Current density J = −Iₙₐ refers to the fast sodium current alone. Inward current is positive and outward current is negative. The suffix `_pA_per_pF` denotes pA/pF. The dimensionless variable `g` scales each model’s nominal maximal sodium conductance. Voltages are in mV and times in ms. Measure time from the onset of each step and carry all state variables forward between steps.

## Full endocardial O’Hara–Rudy model (ORd)

[ORd data for S0–S5](ORd.csv) · [Simulated fast sodium current densities for S0 and S5](fourth_sample.png)

S0 is the reference case. S1, S2, S3, and S4 each vary one input, respectively `g`, the activation shift `dM_mV`, the recovery time scale `kappa`, and the initial sodium concentration `Nai_initial_mM`. These identifiers denote cases, not stimuli. In S5, the activation shift was fixed at +3 mV. The other three inputs were fitted to reproduce samples c, d, and o from S0. Sample m was excluded from the fit.

**Initial state.** Use the endocardial initial values in SAN-ORd CellML revision e65b98c. Set both intracellular and subspace sodium concentrations to `Nai_initial_mM` for each case. The nominal value is 7 mM. The first coefficient in the reciprocal of the slow h time constant (τhs) is 0.009794. The 1 Hz diastolic concentrations of 7.23 mM and the coefficient of 0.009764 in [Text S1 of O’Hara et al., pp. 5–6](https://doi.org/10.1371/journal.pcbi.1002061.s001) differ from these CellML values. With the fit held fixed, changing only the coefficient to 0.009764 increases the absolute difference at sample o from less than 10⁻⁶ to approximately 0.000788 pA/pF.

Prescribe voltage throughout the sequence. Retain the other 40 state equations, including the changing ion concentrations and phosphorylation dynamics. Disable the model’s pacing stimulus. Use the same parameter values throughout a given simulation, including conditioning.

| Step | Voltage (mV) | Duration (ms) | Measurement |
|---|---:|---:|---|
| Conditioning | −88 | 800 | |
| Holding | −120 | 1,000 | |
| First test | −20 | 0.38 | c at the end of the step |
| Voltage jump | +80 | 0.10 | d immediately after the jump |
| Return | −20 | 99.52 | |
| Recovery | −110 | 12 | |
| Second test, first level | −45 | 0.45 | |
| Second test, second level | −32 | 0.30 | m at the end of the step |
| Second test, third level | −10 | 0.50 | o at 0.25 ms |

Multiply the nominal maximal conductance of 75 mS/µF by `g`. A positive `dM_mV` shifts steady-state activation m∞ toward more positive voltages. At voltages ≤ −50 mV, multiply the h and j time constants, including those of the phosphorylated branches, by `kappa`. The label m in the table identifies a current sample, distinct from the activation gate.

**What the jump measures.** The ideal jump excludes capacitive current. Evaluate c and d on opposite sides of the voltage discontinuity with the same gates and concentrations. For an ohmic current, the open conductance is the negative of the slope of J versus V.

- G_open = (c − d)/(100 mV), reported in `G_open_mS_per_uF` (mS/µF).
- Eₙₐ = −20 mV + c/G_open, reported in `ENa_mV` at the jump, provided G_open is nonzero.

S0 and S5 agree within 10⁻⁶ pA/pF at c, d, and o despite a 13.46% difference in maximal conductance. At −32 mV, sample m differs by 85.716 pA/pF. The figure groups c, d, and o before the held-out sample m. In the actual protocol, m precedes o.

## Epicardial ten Tusscher–Panfilov model (TT06)

[TT06 data for T1–T3](TT06.csv)

These simulations retain only the fast sodium current and its m, h, and j gates. Initialize all three gates at steady state at −85.23 mV for the specified parameters. Prescribe voltage and impose the constant sodium reversal potential `ENa_mV` in each row. Multiply the nominal maximal conductance of 14.838 mS/µF by `g`. A positive `a_mV` shifts m∞ toward more positive voltages. The multiplier `kappa` scales the h and j time constants during every step. Propagate each gate using its exponential solution at constant voltage.

| Step | Voltage (mV) | Duration (ms) | Measurement |
|---|---:|---:|---|
| Holding | −120 | 1,000 | |
| First test | −20 | 0.205 | J₁ at the end of the step |
| Voltage jump | +75 | 0.10 | J₄ immediately after the jump |
| Return | −20 | 100 | |
| Recovery | −110 | 11 | |
| Second test | −20 | 100 | J₂ at 0.205 ms |
| Holding | −120 | 1,000 | |
| Third test | −46 | 0.743 | J₃ at the end of the step |

J₁ through J₄ are signed samples at the indicated times. Compare J₁ in T1 and T3. T3 has 20% higher maximal conductance, yet the two J₁ values are close. Compare J₃ and J₄ as well. The ideal jump gives Eₙₐ = −20 mV + (95 mV) J₁/(J₁ − J₄) for J₁ ≠ J₄. J₄ is negative in T1 and T3 and positive in T2. Substituting its absolute value in T3 would give 83.88961 mV instead of 67.51180 mV.

## Sources, adaptations, and attribution

**ORd.** [Thomas O’Hara, László Virág, András Varró, and Yoram Rudy (2011)](https://doi.org/10.1371/journal.pcbi.1002061). CellML encoding of *The ORd human ventricular action potential model* by **Steven Niederer**. The original source review accessed [Physiome exposure e/639](https://models.cellml.org/e/639/Ohara_Rudy_2011.cellml/license_citation), revision fe51425ce5ef, on December 30, 2026, at approximately 14:15 CET. The recorded XML is byte-for-byte identical to [SAN-ORd revision e65b98c32226f05047cd3ca5ed6bbf22919887a1](https://models.cellml.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml), listed under [CC BY 3.0 in the odezoo registry](https://github.com/ComputationalPhysiology/odezoo/blob/main/models/ohara_rudy_2011/model.toml). XML SHA-256 `57c712e043e07c45847f331fadb5295305736d231f0506ae61cb4dfea23052e0`. Adaptations include the specified voltage sequence, initial sodium concentrations, kinetic parameters, and sampling times. The original study calculated the measurements with Radau and checked them with LSODA.

**TT06.** Kirsten H. W. J. ten Tusscher and Alexander V. Panfilov, [Alternans and spiral breakup in a human ventricular tissue model (2006)](https://doi.org/10.1152/ajpheart.00109.2006). Epicardial CellML encoding by **Penny Noble**. The original source review accessed [Physiome revision 5dc42395eef6044fe766786f7bff197dea355eb3](https://models.cellml.org/workspace/tentusscher_panfilov_2006/@@rawfile/5dc42395eef6044fe766786f7bff197dea355eb3/ten_tusscher_model_2006_IK1Ko_epi_units.cellml) on December 30, 2026, at approximately 14:19 CET. The [odezoo registry](https://raw.githubusercontent.com/ComputationalPhysiology/odezoo/main/models/tentusscher_2006_epi/model.toml) lists the revision under CC BY 3.0. Its recorded XML SHA-256 is `999e4af049776f18a35aa30e09c3a8fa9487ab0b2e9ef6a77489dd371e1d6e6a`. Adaptations include isolating the fast current, changing the parameters and voltage sequence, and calculating the four signed samples. The original provenance review rechecked the registry entries for both models on December 30, 2026, at approximately 15:21 CET.

A second source check on December 30, 2026, at 17:16:46 UTC confirmed that the ORd XML files from exposure e/639 and revision e65b98c have identical SHA-256 digests. The two sets of ORd examples use the full endocardial model under voltage clamp. The interactive voltage protocols use a reduced fast sodium model. Results depend on the equations, initial conditions, and readout times specified for each protocol.

The English edition retains the numerical values, standardizes the field names and units, adds explicit TT06 case identifiers, and redraws the figure from simulated data. An independent check on December 30, 2026, at 18:12 CET reproduced the tabulated currents directly from the MathML equations of the [licensed epicardial CellML model](https://models.cellml.org/exposure/a7179d94365ff0c9c0e6eb7c6a787d3d/ten_tusscher_model_2006_IK1Ko_epi_units.cellml/license_citation) with the stated protocol and parameters. The repository specifies [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) for that encoding. See also the [original article record](https://pubmed.ncbi.nlm.nih.gov/16565318/).

**Reference potential.** These examples prescribe the sodium reversal potential. The reference value is (1000 RT/F) ln(140/8.604) = 74.51180391194544 mV with R = 8.314 J/(mol·K), F = 96,485 C/mol, and T = 310 K. Cases T1, T2, and T3 use offsets of 0, +7, and −7 mV from this reference, respectively. With the constants in the archived XML (R = 8.314472 J/(mol·K) and F = 96,485.3415 C/mol), the same initial concentrations give 74.51577033261326 mV. The examples retain the original rounded constants for reproducibility.

The identified formulations retain their [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/) terms. Keep the credits, sources, license links, and descriptions of changes with the tables and figure. Identify further adaptations and preserve the rights granted by the license without adding restrictions to the covered material. Attribution does not imply endorsement. For the Physiome Model Repository, see [Lloyd, Lawson, Hunter, and Nielsen (2008)](https://doi.org/10.1093/bioinformatics/btn390).

This example set consists of synthetic results, an original figure, and documentation. It contains no third-party code or CellML files, journal figures, or patient data. Attribution of the model formulations does not change the terms governing original MULE-M materials.

**Reuse.** When sharing these synthetic tables or the accompanying figure, keep this document with them. The [laboratory credits](https://mule-m.org/sodium.html#credits) identify the source models and distinguish the interactive simulations from these records.
