# Data and privacy in MULE-M 1.13.0

<a id="datos-y-privacidad-en-mule-m-190"></a>
<a id="datos-y-privacidad-en-mule-m-182"></a>
<a id="datos-y-privacidad-en-mule-m-181"></a>
<a id="datos-y-privacidad-en-mule-m-180"></a>
<a id="datos-y-privacidad-en-mule-m-170"></a>

<a id="datos-y-privacidad-en-mule-m-160"></a>
<a id="datos-y-privacidad-en-mule-m-152"></a>
<a id="datos-y-privacidad-en-mule-m-151"></a>
<a id="datos-y-privacidad-en-mule-m-150"></a>
<a id="datos-y-privacidad-en-mule-m-142"></a>
<a id="datos-y-privacidad-en-mule-m-141"></a>

<a id="datos-y-privacidad-en-mule-m-140"></a>
<a id="data-and-privacy-in-mule-m-190"></a>
<a id="data-and-privacy-in-mule-m-182"></a>
<a id="data-and-privacy-in-mule-m-181"></a>
<a id="data-and-privacy-in-mule-m-180"></a>
<a id="data-and-privacy-in-mule-m-170"></a>
<a id="data-and-privacy-in-mule-m-160"></a>
<a id="data-and-privacy-in-mule-m-152"></a>
<a id="data-and-privacy-in-mule-m-151"></a>
<a id="data-and-privacy-in-mule-m-150"></a>
<a id="data-and-privacy-in-mule-m-142"></a>
<a id="data-and-privacy-in-mule-m-141"></a>

<a id="data-and-privacy-in-mule-m-140"></a>

## Contents of the application

| Source | Content and purpose |
|---|---|
| Transient ischemia | Projecting a vector onto twelve axes in a schematic beat shows how the diastolic baseline can shift while the measured ST displacement stays the same. |
| [STAFF III](https://physionet.org/content/staffiii/1.0.0/) | The viewer is empty. The [method](staff/METODO.md), [credits](staff/datos/AVISO.txt) and aggregate counts are included. The signal file, individual review decisions and importer are reserved for private research. |
| [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) | Ten losslessly compressed 500 Hz ECGs. Folds and record keys allow readers to repeat fitting comparisons and check them against the result tables and source catalog. Demographic records are omitted. Synthetic scans and fictional sites have no patient-level correspondence with these recordings. |
| [PhysioNet Challenge 2007](https://physionet.org/content/challenge-2007/1.0.0/) | Module 08 uses four averaged Glasgow beats with 120 recording sites per beat, twelve calculated leads and geometry derived from case 3 to study transfer between surfaces. Personal headers and original scans are excluded. See the [scope of the tables](results/torso/AVISO.txt). |

Signals and geometries can be linked to their sources. A record key or file fingerprint does not guarantee anonymity. Only use files you are authorized to process. The [MULE-M license](LICENSE) and [third-party terms](DERECHOS.md) have different scopes.

## Data held during a session

| Workspace | What remains | How to clear it |
|---|---|---|
| STAFF III viewer | A verified pilot file is held in the viewer. | Close the file in the viewer to clear its plots, tables and references. |
| Module 13 | One locally imported ECG. Opening another replaces it here. | Use “Remove local ECG” here. The other modules can still hold a separate copy. |
| Modules 15–17 | The three modules share a case and viewing history. | Use “Remove local ECG” in this group. Check module 13 separately. Reload the laboratory to end the in-memory session. |
| Research series and registries | Individual measurements and site records can remain in memory while switching panels. | Reload or close the laboratory tab. Save an authorized private copy first if needed. |
| Downloaded files | CSV, JSON and other exports may contain individual signals, parameters or identifiers. | Clear them separately on the device. Closing a viewer leaves originals and exported copies in place. |

Changing a panel or closing a plot can leave a case available in another module. Clear each open tab. The menu layout can persist on reload in the same tab. Saved O’Hara–Rudy display preferences can persist across visits until removed in the comparison or cleared in browser settings.

Use public examples for correspondence. Omit patient information and attachments.

## Working locally

- To open the pilot, extract the ZIP, disconnect from the network and open `staff/index.html`. Select the verified local file. The viewer cannot read original PhysioNet files. Reproducing the full preparation requires the private importer.
- The viewer verifies the selected file and loads it into memory. Closing the file clears the plots, tables, and references in the viewer. The original file, any exports, and copies on the device remain in place. The 88-pair comparison separately remembers its display settings.
- Use a private folder with synchronization disabled. Keep recordings, scans, screenshots, headers and individual results out of public messages, shared figures and issue reports. Check metadata and visible identifiers before sharing exports.
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs visitors’ IP addresses. External links lead to sites with their own terms. The viewer processes the selected ECG file in the browser without sending it to the host.

For education and research only. No clinical validation. [Author profile](https://github.com/ajbermejov).

## Ventricular pathophysiology pilots

[Brugada pattern](brugada.html) and [ventricular tachycardia](tv.html). Original teaching diagrams and local readers. The [paired J-point exercise](brugada.html#alignment) generates its own 1,000 Hz signals in the browser and reads no files. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licenses](PILOTOS.md).
