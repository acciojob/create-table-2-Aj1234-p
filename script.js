let table = document.querySelector("#myTable");
let button = document.querySelector('input[type="button"]');
function createTable() {
// button.classList.add('shown-up');
const rn = prompt("Input number of rows");
const rc = prompt("Input number of columns");
if(parseInt(rn)<=0 || parseInt(rc)<=0 || parseInt(rn)<=0 && parseInt(rc)<=0){
    alert("Put only positive value");
	return;
}
for(let ch of rn) if(ch.toLowerCase()>='a' && ch.toLowerCase()<='z') return;
for(let ch of rc) if(ch.toLowerCase()>='a' && ch.toLowerCase()<='z') return;
 
	for (let i = 0; i < parseInt(rn); i++) {
    let tableRow = document.createElement("tr");
    for (let j = 0; j < parseInt(rc); j++) {
      let tableData;
        tableData = document.createElement("td");
        tableData.textContent = `Row-${i} Column-${j}`;
      tableRow.appendChild(tableData);
    }
    table.appendChild(tableRow);
  }
}
