function section2CreateTable() {

  // getting element to push table
  const tableWrapper = document.getElementById("section2tableWrapper");

  const specs = [
    { parameter: "Pipe Diameter Range", specification: "20mm to 1600mm (3/4” to 63”)" },
    { parameter: "Pressure Ratings", specification: "PN 2.5, PN 4, PN 6, PN 8, PN 10, PN 12.5, PN 16" },
    { parameter: "Standard Dimension Ratio", specification: "SDR 33, SDR 26, SDR 21, SDR 17, SDR 13.6, SDR 11" },
    { parameter: "Operating Temperature", specification: "-40C to +80C (-40F to +176F)" },
    { parameter: "Service Life", specification: "50+ Years (at 20°C, PN 10)" },
    { parameter: "Material Density", specification: "0.95 – 0.96 g/cm³" },
    { parameter: "Certification Standards", specification: "IS 5984, ISO 4427, ASTM D3035" },
    { parameter: "Joint Type", specification: "Butt Fusion, Electrofusion, Mechanical" },
    { parameter: "Coil Lengths", specification: "Up to 500m (for smaller diameters)" },
    { parameter: "Country of Origin", specification: "🇮🇳 India" }
  ];

  const table = document.createElement("table");
  table.classList.add("specTable");

  const thead = document.createElement("thead");

  const headRow = document.createElement("tr");
  headRow.classList.add("specTableHead");

  const th1 = document.createElement("th");
  th1.classList.add("specTableHeader");
  th1.textContent = "PARAMETER";

  const th2 = document.createElement("th");
  th2.classList.add("specTableHeader");
  th2.textContent = "SPECIFICATION";

  headRow.appendChild(th1);
  headRow.appendChild(th2);
  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");
  tbody.classList.add("specTableBody");

  specs.forEach(item => {

    const row = document.createElement("tr");
    row.classList.add("specTableRow");

    const td1 = document.createElement("td");
    td1.classList.add("specTableParameter");
    td1.textContent = item.parameter;

    const td2 = document.createElement("td");
    td2.classList.add("specTableSpecification");
    td2.textContent = item.specification;

    row.appendChild(td1);
    row.appendChild(td2);

    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);

  tableWrapper.appendChild(table);
}

window.section2CreateTable = section2CreateTable;