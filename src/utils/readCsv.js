import fs from "node:fs";

/**
 * Lee un CSV (UTF-8, cabecera en la primera línea) con fs
 * y devuelve un array de objetos { columna: valor }.
 * Todos los valores llegan como texto: cada semilla los convierte a su tipo.
 */
export function readCsv(filePath) {
  const texto = fs.readFileSync(filePath, "utf-8").replace(/^\uFEFF/, "");
  const lineas = texto.split(/\r?\n/).filter((linea) => linea.trim() !== "");
  const cabecera = parseLinea(lineas[0]);

  return lineas.slice(1).map((linea) => {
    const valores = parseLinea(linea);
    return Object.fromEntries(cabecera.map((columna, i) => [columna, valores[i] ?? ""]));
  });
}

// Separa una línea por comas respetando los campos entre comillas
function parseLinea(linea) {
  const campos = [];
  let actual = "";
  let entreComillas = false;

  for (let i = 0; i < linea.length; i++) {
    const caracter = linea[i];

    if (entreComillas) {
      if (caracter === '"' && linea[i + 1] === '"') {
        actual += '"';
        i++;
      } else if (caracter === '"') {
        entreComillas = false;
      } else {
        actual += caracter;
      }
    } else if (caracter === '"') {
      entreComillas = true;
    } else if (caracter === ",") {
      campos.push(actual);
      actual = "";
    } else {
      actual += caracter;
    }
  }

  campos.push(actual);
  return campos;
}
