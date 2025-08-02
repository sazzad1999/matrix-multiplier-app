function parseMatrix(text) {
  return text.trim().split("\n").map(row =>
    row.split(",").map(Number)
  );
}

function multiplyMatrices() {
  const matrixA = parseMatrix(document.getElementById("matrixA").value);
  const matrixB = parseMatrix(document.getElementById("matrixB").value);

  const rowsA = matrixA.length;
  const colsA = matrixA[0].length;
  const rowsB = matrixB.length;
  const colsB = matrixB[0].length;

  if (colsA !== rowsB) {
    alert("Number of columns in Matrix A must equal number of rows in Matrix B.");
    return;
  }

  const result = new Array(rowsA).fill().map(() => new Array(colsB).fill(0));

  for (let i = 0; i < rowsA; i++) {
    for (let j = 0; j < colsB; j++) {
      for (let k = 0; k < colsA; k++) {
        result[i][j] += matrixA[i][k] * matrixB[k][j];
      }
    }
  }

  document.getElementById("resultDisplay").textContent = result.map(row => row.join("\t")).join("\n");
}
