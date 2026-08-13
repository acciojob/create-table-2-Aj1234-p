let table = document.querySelector("#myTable");
let button = document.querySelector('input[type="button"]');
function createTable() {
button.classList.add('shown-up');
const rn = prompt("Input number of rows");
const rc = prompt("Input number of columns");
  for (let i = 0; i < parseInt(rn); i++) {
    let tableRow = document.createElement("tr");
    for (let j = 0; j < parseInt(rc); j++) {
      let tableData;
      if (i == 0) {
        tableData = document.createElement("th");
        tableData.textContent = `Row-${i} Coloumn-${j}`;
      } else {
        tableData = document.createElement("td");
        tableData.textContent = `Row-${i} Coloumn-${j}`;
      }
      tableRow.appendChild(tableData);
    }
    table.appendChild(tableRow);
  }
}
