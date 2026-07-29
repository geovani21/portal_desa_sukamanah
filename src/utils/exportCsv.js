export const exportToCSV = (filename, rows, headers) => {
  if (!rows || !rows.length) {
    return;
  }
  const separator = ",";
  const keys = headers ? headers.map(h => h.key) : Object.keys(rows[0]);
  const headerRow = headers ? headers.map(h => `"${h.label}"`).join(separator) : keys.join(separator);

  const csvContent =
    "data:text/csv;charset=utf-8,\uFEFF" +
    headerRow +
    "\n" +
    rows
      .map(row => {
        return keys
          .map(k => {
            let cell = row[k] === null || row[k] === undefined ? "" : row[k];
            cell = typeof cell === "object" ? JSON.stringify(cell) : String(cell);
            cell = cell.replace(/"/g, '""');
            return `"${cell}"`;
          })
          .join(separator);
      })
      .join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
