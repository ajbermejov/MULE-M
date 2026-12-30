# Recovery of fast sodium current

These seven synthetic examples describe ideal voltage-clamp simulations at 310 K without measurement noise. The reported current density is J = −Iₙₐ for the fast sodium current alone. Inward current is positive. Each time is measured from the onset of the corresponding voltage step. State variables carry over between steps.

The two tables use separate case identifiers. In both, `g` is the ratio of maximal fast sodium conductance to its model-specific nominal value. The dimensionless factors `kappa` and `alpha` multiply time constants, so values above one slow the corresponding gates. The suffix `_pA_per_pF` denotes pA/pF. Voltages are in mV and times in ms.

## Full endocardial O’Hara–Rudy model (ORd)

[ORd data for O1–O4](ORd.csv) · [First-pulse traces and peak currents for O1 and O2](ORd_peaks.png)

**Initial state.** Start from the endocardial initial values in SAN-ORd CellML revision e65b98c. Both intracellular and subspace sodium concentrations start at 7 mM. The first coefficient in the reciprocal of the slow h time constant (τhs) is 0.009794. These values differ from the 1 Hz diastolic concentrations of 7.23 mM and the coefficient of 0.009764 in [Text S1 of O’Hara et al., pp. 5–6](https://doi.org/10.1371/journal.pcbi.1002061.s001). The fitted peak agreement depends on the specified formulation and initial conditions.

Prescribe voltage throughout the sequence. Retain the other 40 state equations, including the changing ion concentrations and phosphorylation dynamics. Disable the model’s pacing stimulus. Use the same parameter values throughout a given simulation, including conditioning.

| Step | Voltage (mV) | Duration (ms) | Measurement |
|---|---:|---:|---|
| Conditioning | −88 | 800 | |
| Holding | −120 | 1,000 | |
| Test pulse 1 | −20 | 100 | J₁, D080, W |
| Recovery | −110 | 12 | |
| Test pulse 2 | −20 | 100 | J₂ |
| Recovery | −88 | 900 | |
| Test pulse 3 | −20 | 5 | J₃ |

- Multiply the nominal fast sodium conductance of 75 mS/µF by `g`. A positive `delta_mV` shifts the steady-state h and j curves toward more positive voltages, including the phosphorylated branches. It does not shift the voltage dependence of the time constants.
- Multiply the h and j time constants, including those of the phosphorylated branches, by `kappa` during conditioning, holding, and recovery and by `alpha` during the test pulses.
- J₁, J₂, and J₃ are the maxima of J over the first 5 ms of the respective pulses. `D080_pA_per_pF` is J at 0.80 ms in pulse 1. `W_ms` is the time between the two crossings of half the first peak current.

**Interpretation.** The fit for O2 matched the three O1 peaks to six significant digits with a 17.07% increase in g. The fit excluded D080 and W. These measurements distinguish the two cases by 111.854 pA/pF and 64.72 µs, respectively. O4 illustrates slower recovery at unchanged g. The third peak probes availability in O3 after a different recovery voltage and duration. The figure uses simulated first-pulse traces and the tabulated measurements.

## Epicardial ten Tusscher–Panfilov model (TT06)

[TT06 data for T1–T3](TT06.csv)

These simulations retain only the fast sodium current and its m, h, and j gates. Initialize all three gates at steady state at −85.23 mV for the specified parameters. Prescribe voltage and hold the sodium reversal potential (`ENa_mV`) fixed at 74.51180391194544 mV, using intracellular and extracellular sodium concentrations of 8.604 and 140 mM. The nominal conductance is 14.838 mS/µF.

| Step | Voltage (mV) | Duration (ms) | Measurement |
|---|---:|---:|---|
| Holding | −120 | 1,000 | |
| Test pulse 1 | −20 | 100 | J₁ |
| Recovery | −110 | 11 | |
| Test pulse 2 | −20 | 100 | J₂ |
| Recovery | −84 | 1,200 | |
| Test pulse 3 | −20 | 5 | J₃ |

The three test pulses share the same `V_test_mV`. A positive `delta_mV` shifts only the steady-state h and j curves toward more positive voltages. The multiplier `kappa` applies to the h and j time constants at every step. Propagate each gate using its exponential solution at constant voltage. Each peak is the maximum over the first 5 ms of its pulse. Compare J₁, J₂/J₁, and J₃/J₁ across the rows. One amplitude measurement cannot identify all three parameters.

## Sources, adaptations, and attribution

**ORd.** [Thomas O’Hara, László Virág, András Varró, and Yoram Rudy (2011)](https://doi.org/10.1371/journal.pcbi.1002061). CellML encoding of *The ORd human ventricular action potential model* by **Steven Niederer**. The original source review accessed [Physiome exposure e/639](https://models.cellml.org/e/639/Ohara_Rudy_2011.cellml/license_citation), revision fe51425ce5ef, on December 30, 2026, at approximately 14:15 CET. The recorded XML is byte-for-byte identical to [SAN-ORd revision e65b98c32226f05047cd3ca5ed6bbf22919887a1](https://models.cellml.org/w/andre/SAN-ORd/file/e65b98c32226f05047cd3ca5ed6bbf22919887a1/Ohara_Rudy_2011.cellml), listed under [CC BY 3.0 in the odezoo registry](https://github.com/ComputationalPhysiology/odezoo/blob/main/models/ohara_rudy_2011/model.toml). XML SHA-256 `57c712e043e07c45847f331fadb5295305736d231f0506ae61cb4dfea23052e0`. Adaptations include the voltage protocol, parameter changes, piecewise integration, and readouts described above. The original study checked the peaks using LSODA and Radau.

**TT06.** [Kirsten H. W. J. ten Tusscher and Alexander V. Panfilov (2006)](https://doi.org/10.1152/ajpheart.00109.2006). Epicardial CellML encoding of *Alternans and spiral breakup in a human ventricular tissue model* by **Penny Noble**. The original source review compared the equations and initial values for the fast current and its three gates in [Physiome exposure e/80d](https://models.cellml.org/e/80d/ten_tusscher_model_2006_epi.cellml/license_citation) with [Physiome revision 5dc42395eef6044fe766786f7bff197dea355eb3](https://models.cellml.org/workspace/tentusscher_panfilov_2006/file/5dc42395eef6044fe766786f7bff197dea355eb3/ten_tusscher_model_2006_IK1Ko_epi_units.cellml), accessed on December 30, 2026, at approximately 14:19 CET. The [odezoo registry](https://github.com/ComputationalPhysiology/odezoo/blob/main/models/tentusscher_2006_epi/model.toml) lists the latter revision under CC BY 3.0. Its recorded XML SHA-256 is `999e4af049776f18a35aa30e09c3a8fa9487ab0b2e9ef6a77489dd371e1d6e6a`. The comparison applies only to those four components. Adaptations include isolating the fast current and modifying the protocol and parameters. The analytical propagation was checked against Radau.

A second source check on December 30, 2026, at 17:16:46 UTC confirmed that the ORd XML files from exposure e/639 and revision e65b98c have identical SHA-256 digests. The two sets of ORd examples use the full endocardial model under voltage clamp. The interactive voltage protocols use a reduced fast sodium model. Results depend on the equations, initial conditions, and readout times specified for each protocol.

The English edition retains the numerical values, standardizes the field names and units, adds explicit TT06 case identifiers, and redraws the figure from simulated data. An independent check on December 30, 2026, at 18:12 CET reproduced the tabulated currents directly from the MathML equations of the [licensed epicardial CellML model](https://models.cellml.org/exposure/a7179d94365ff0c9c0e6eb7c6a787d3d/ten_tusscher_model_2006_IK1Ko_epi_units.cellml/license_citation) with the stated protocol and parameters. The repository specifies [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) for that encoding. See also the [original article record](https://pubmed.ncbi.nlm.nih.gov/16565318/).

**Reference potential.** These examples prescribe the sodium reversal potential. The reference value is (1000 RT/F) ln(140/8.604) = 74.51180391194544 mV with R = 8.314 J/(mol·K), F = 96,485 C/mol, and T = 310 K. The recovery series uses this fixed value in all three cases. With the constants in the archived XML (R = 8.314472 J/(mol·K) and F = 96,485.3415 C/mol), the same initial concentrations give 74.51577033261326 mV. The examples retain the original rounded constants for reproducibility.

The identified formulations retain their [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/) terms. Keep the credits, sources, license links, and descriptions of changes with the tables and figure. Identify further adaptations and preserve the rights granted by the license without adding restrictions to the covered material. Attribution does not imply endorsement. For the Physiome Model Repository, see [Lloyd, Lawson, Hunter, and Nielsen (2008)](https://doi.org/10.1093/bioinformatics/btn390).

This example set consists of synthetic results, an original figure, and documentation. It contains no third-party code or CellML files, journal figures, or patient data. Attribution of the model formulations does not change the terms governing original MULE-M materials.

**Reuse.** When sharing these synthetic tables or the accompanying figure, keep this document with them. The [laboratory credits](https://mule-m.org/sodium.html#credits) identify the source models and distinguish the interactive simulations from these records.
