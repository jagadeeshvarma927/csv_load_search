// Small CSV loader + Fuse.js fuzzy search example

const statusEl = document.getElementById('status');
const tbody = document.getElementById('tbody');
const thead = document.getElementById('thead');
const searchInput = document.getElementById('search');
const clearBtn = document.getElementById('clear');

let data = [];
let fuse;

function buildTableHeaders(fields) {
  thead.innerHTML = '<tr>' + fields.map(f => `<th>${f}</th>`).join('') + '</tr>';
}

function renderRows(rows, highlightMatches = true) {
  if (!rows || rows.length === 0) {
    tbody.innerHTML = '<tr><td class="empty" colspan="100">No results</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map(row => {
    const cells = Object.keys(row).map(k => `<td>${escapeHtml(row[k] ?? '')}</td>`).join('');
    return `<tr>${cells}</tr>`;
  }).join('');
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function loadCSV() {
  statusEl.textContent = 'Loading CSV...';
  if (typeof Papa === 'undefined') {
    statusEl.textContent = 'PapaParse not loaded.';
    return;
  }

  Papa.parse('data.csv', {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      data = results.data;
      if (data.length === 0) {
        statusEl.textContent = 'No data found in CSV.';
        renderRows([]);
        return;
      }

      buildTableHeaders(Object.keys(data[0]));

      // Setup Fuse
      if (typeof Fuse === 'undefined') {
        statusEl.textContent = 'Fuse.js not loaded.';
        renderRows(data);
        return;
      }

      const options = {
        keys: Object.keys(data[0]),
        includeScore: true,
        threshold: 0.4,
        ignoreLocation: true,
      };
      fuse = new Fuse(data, options);

      statusEl.textContent = `Loaded ${data.length} rows.`;
      renderRows(data);
    },
    error: (err) => {
      statusEl.textContent = 'Error loading CSV: ' + err.message;
    }
  });
}

searchInput.addEventListener('input', e => {
  const q = e.target.value.trim();
  if (!q) {
    renderRows(data);
    statusEl.textContent = `Showing ${data.length} rows.`;
    return;
  }

  const results = fuse.search(q).map(r => r.item);
  statusEl.textContent = `Found ${results.length} results for "${q}"`;
  renderRows(results);
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchInput.dispatchEvent(new Event('input'));
});

// Kick off
window.addEventListener('DOMContentLoaded', loadCSV);
