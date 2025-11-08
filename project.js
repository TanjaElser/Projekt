let rows = [];

function addRow() {
  const now = new Date().toLocaleString();
  const newRow = {
    id: Date.now(),
    bauabschnitt: '',
    beschreibung: '',
    soll: '',
    ist: '',
    fertigstellung: '',
    datum: now
  };
  rows.unshift(newRow);
  renderTable();
}

function updateRow(id, field, value) {
  const index = rows.findIndex(r => r.id === id);
  if (index !== -1) {
    rows[index][field] = value;
    rows[index].datum = new Date().toLocaleString();
    rows.sort((a, b) => new Date(b.datum) - new Date(a.datum)); // Neueste oben
    renderTable();
  }
}

function renderTable() {
  const tbody = document.querySelector('#bauTabelle tbody');
  tbody.innerHTML = '';
  rows.forEach(row => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td><input value="${row.bauabschnitt}" onchange="updateRow(${row.id}, 'bauabschnitt', this.value)"></td>
      <td><input value="${row.beschreibung}" onchange="updateRow(${row.id}, 'beschreibung', this.value)"></td>
      <td><input value="${row.soll}" onchange="updateRow(${row.id}, 'soll', this.value)"></td>
      <td><input value="${row.ist}" onchange="updateRow(${row.id}, 'ist', this.value)"></td>
      <td><input type="date" value="${row.fertigstellung}" onchange="updateRow(${row.id}, 'fertigstellung', this.value)"></td>
      <td>${row.datum}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportCSV() {
  if (rows.length === 0) {
    alert('Keine Daten zum Exportieren vorhanden.');
    return;
  }

  const header = ['Bauabschnitt', 'Beschreibung', 'Soll-Kosten', 'Ist-Kosten', 'Fertigstellungsdatum', 'Aktuelles Datum'];
  const csvRows = [
    header.join(';'),
    ...rows.map(r => [
      r.bauabschnitt,
      r.beschreibung,
      r.soll,
      r.ist,
      r.fertigstellung,
      r.datum
    ].map(v => `"${v}"`).join(';'))
  ];

  const csvData = csvRows.join('\n');
  const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'baukosten_uebersicht.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
