# Data and privacy in MULE-M 1.21.6

<a id="data-and-privacy-in-mule-m-1215"></a>
<a id="data-and-privacy-in-mule-m-1214"></a>
<a id="data-and-privacy-in-mule-m-1213"></a>
<a id="data-and-privacy-in-mule-m-1212"></a>
<a id="data-and-privacy-in-mule-m-1211"></a>
<a id="data-and-privacy-in-mule-m-1210"></a>
<a id="data-and-privacy-in-mule-m-1200"></a>
<a id="data-and-privacy-in-mule-m-1190"></a>
<a id="data-and-privacy-in-mule-m-1181"></a>
<a id="data-and-privacy-in-mule-m-1180"></a>
<a id="data-and-privacy-in-mule-m-1171"></a>
<a id="data-and-privacy-in-mule-m-1170"></a>
<a id="data-and-privacy-in-mule-m-1160"></a>
<a id="data-and-privacy-in-mule-m-1150"></a>
<a id="data-and-privacy-in-mule-m-1141"></a>
<a id="data-and-privacy-in-mule-m-1140"></a>
<a id="data-and-privacy-in-mule-m-1130"></a>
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
| [Spatial sampling](modules/02/index.html#sampling) | The comparison and map contain only simulated data. Match `time_ms` in both files. The [laboratory CSV dictionary](measurement-units.txt) distinguishes these files from website exports and defines the sampling intervals. |
| [Cardiac sodium identifiability](sodium.html#credits) | The six experiments use simulated data. CSV files contain model settings and calculated results. The `software` row lists both editions. Save the matching source record before the next export. It identifies the producer, the revision of the calculation code, the CSV byte count, and the SHA-256 digest when available. Retain the model credits with the exported data. |
| Transient ischemia | Projecting a vector onto twelve axes in a schematic beat shows how the diastolic baseline can shift while the measured ST displacement stays the same. |
| [STAFF III](https://physionet.org/content/staffiii/1.0.0/) | The viewer is empty. The [method](staff/METODO.md), [credits](staff/datos/AVISO.txt) and aggregate counts are included. The signal file, individual review decisions and importer are reserved for private research. |
| [PTB-XL 1.0.3](https://physionet.org/content/ptb-xl/1.0.3/) | Ten losslessly compressed 500 Hz ECGs. Folds and record keys allow readers to repeat fitting comparisons and check them against the result tables and source catalog. Demographic records are omitted. Synthetic scans and fictional sites have no patient-level correspondence with these recordings. |
| [PhysioNet Challenge 2007](https://physionet.org/content/challenge-2007/1.0.0/) | Module 08 uses four averaged Glasgow beats with 120 recording sites per beat, twelve calculated leads and geometry derived from case 3 to study transfer between surfaces. Personal headers and original scans are excluded. See the [scope of the tables](results/torso/AVISO.txt). |

Signals and geometries can be linked to their sources. A record key or file fingerprint does not guarantee anonymity. Only use files you are authorized to process. The [MULE-M license](LICENSE) and [third-party terms](DERECHOS.md) have different scopes.

## Data held during a session

| Workspace | What remains | How to clear it |
|---|---|---|
| STAFF III viewer | A verified pilot file is held in the viewer. | Choose “Close file” to clear the plots, tables and references. |
| Brugada and ventricular tachycardia viewers | Each viewer holds its own local records. | Choose “Close local records” in each viewer to return to its teaching diagram. |
| Modules 11 and 13 | Each module can hold its own ECG. A fitted profile can remain available after you remove the recording. | Choose “Remove local ECG” in each module. To clear derived profiles, restart the laboratory. |
| Module 14 | Volumes, masks and earlier contours can remain in memory. | Choose “Close study” for a local volume. Restart the laboratory to clear all working copies. |
| Modules 15–17 | The three modules share a case and viewing history. | Choose “Close local ECG” for this group. Clear separate recordings in modules 11 and 13. |
| ECG history in modules 15–19 | The laboratory can retain signal fingerprints to detect repeated use of the same ECG after you close it. | Restarting the laboratory clears this history. Keep your own study log to track prior use across sessions. |
| Series and registries in modules 17–20 | Individual measurements and site records can remain in memory. | Save authorized work privately, then close all local data or close the tab. |
| Downloaded files | Exports may contain signals, measurements or identifiers. | Review local data before confirming an export. Keep the saved files private and remove unwanted copies on your device. |

The “Local data in this tab” panel lists the affected modules. Choose “Close all local data” to restart the laboratory. Confirm only after saving any work you need. The restart discards unsaved results and settings. It leaves original files, downloads, saved preferences and other tabs in place. If the button is unavailable, save any authorized work privately and close each laboratory tab.

To reopen a registry in module 19 or 20, save the PR19 JSON file. An INT20 summary or a CSV export cannot restore the registry. When you have unsaved changes, choose “I verified the saved copy” only after you have checked the latest PR19 file in your private folder. If you cancel the download, the warning stays active. The suggested filenames omit study codes. The files can still contain sensitive information.

Changing a panel or closing a plot can leave a case available in another module. Clear each open tab. The menu layout can persist on reload in the same tab. Saved O’Hara–Rudy display preferences can persist across visits until removed in the comparison or cleared in browser settings.

Use public examples for correspondence. Omit patient information and attachments.

## Working locally

- To open the pilot, extract the ZIP, disconnect from the network and open `staff/index.html`. Select the verified local file. The viewer cannot read original PhysioNet files. Reproducing the full preparation requires the private importer.
- The viewer verifies the selected file and loads it into memory. Closing the file clears the plots, tables, and references in the viewer. The original file, any exports, and copies on the device remain in place. The 88-pair comparison separately remembers its display settings.
- Use a private folder with synchronization disabled. Keep recordings, scans, screenshots, headers and individual results out of public messages, shared figures and issue reports. Check metadata and visible identifiers before sharing exports.
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs visitors’ IP addresses. External links lead to sites with their own terms. The viewer processes the selected ECG file in the browser without sending it to the host.

For education and research only. No clinical validation. [Author profile](https://github.com/ajbermejov).

## Ventricular pathophysiology pilots

[Brugada pattern](https://ajbermejov.github.io/MULE-M/brugada.html) and [ventricular tachycardia](https://ajbermejov.github.io/MULE-M/tv.html). Original teaching diagrams and local readers. The [paired J-point exercise](https://ajbermejov.github.io/MULE-M/brugada.html#alignment) generates its own 1,000 Hz signals in the browser and reads no files. HUCA and Leipzig signals and annotations are excluded from the ZIP. [Methods, sources and licenses](PILOTOS.md).
