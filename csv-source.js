'use strict'
// Identify the calculation source separately from the CSV and session formats.
window.csvSource = (() => {
  const producer = 'MULE-M laboratory'
  const repository = 'https://github.com/ajbermejov/MULE-M'
  const revision = '03b3b91ecf68589c8feec6915b8979d3b9fed8e9'
  let latest = 0
  async function record(link, name, csv, details) {
    const request = ++latest
    link.hidden = true
    if (link.hasAttribute('href')) URL.revokeObjectURL(link.href)
    const bytes = new TextEncoder().encode(csv)
    let sha256 = null
    if (window.crypto?.subtle) {
      try {
        const hash = await crypto.subtle.digest('SHA-256', bytes)
        sha256 = Array.from(new Uint8Array(hash), x => x.toString(16).padStart(2, '0')).join('')
      } catch {
        // The source record is also available without a browser digest.
      }
    }
    if (request !== latest) return
    const data = {producer, repository, calculation_revision: revision, ...details,
      csv_file: name, csv_bytes: bytes.length, csv_sha256: sha256}
    const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], {type: 'application/json'})
    link.href = URL.createObjectURL(blob)
    link.download = name.replace(/\.csv$/, '-source.json')
    link.textContent = 'Save source record for ' + name + ' (JSON)'
    link.hidden = false
  }
  return Object.freeze({revision, record})
})()
