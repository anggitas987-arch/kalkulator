function tambahBaris() {
  const tableBody = document.getElementById("tableBody");
  const rowCount = tableBody.rows.length;
  const row = tableBody.insertRow();
  row.innerHTML = `
    <td>${rowCount + 1}</td>
    <td><input type="text" placeholder="Nama Mata Kuliah"></td>
    <td><input type="number" min="1" value="2" class="sks"></td>
    <td>
      <select class="nilai">
        <option value="A">A</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="D">D</option>
        <option value="E">E</option>
      </select>
    </td>
    <td class="mutu">0.00</td>
  `;
}

function hitungIPS() {
  const rows = document.querySelectorAll("#tableBody tr");
  let totalSKS = 0;
  let totalMutu = 0;

  rows.forEach(row => {
    const sks = parseFloat(row.querySelector(".sks").value);
    const nilai = row.querySelector(".nilai").value;
    const bobot = getBobot(nilai);
    const mutu = sks * bobot;

    row.querySelector(".mutu").textContent = mutu.toFixed(2);
    totalSKS += sks;
    totalMutu += mutu;
  });

  const ips = totalMutu / totalSKS;

  document.getElementById("totalSKS").textContent = totalSKS;
  document.getElementById("totalMutu").textContent = totalMutu.toFixed(2);
  document.getElementById("ips").textContent = ips.toFixed(2);
}

function getBobot(nilai) {
  switch (nilai) {
    case "A": return 4.0;
    case "A-": return 3.67;
    case "B+": return 3.33;
    case "B": return 3.0;
    case "C+": return 2.5;
    case "C": return 2.0;
    case "D": return 1.0;
    case "E": return 0.0;
    default: return 0;
  }
}
