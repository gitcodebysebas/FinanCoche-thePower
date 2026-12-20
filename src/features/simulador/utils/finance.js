// Matemática financiera del simulador (sistema de amortización francés).
// El TIN siempre se recibe como fracción anual: 0.0599 equivale a 5,99 %.
// Es la misma fórmula que usan las cuotas del Excel (PMT).

/** Cuota mensual constante para devolver `importe` en `meses` con ese TIN. */
export function calcularCuota(importe, tin, meses) {
  if (importe <= 0 || meses <= 0) return 0;
  const interesMensual = tin / 12;
  if (interesMensual === 0) return importe / meses;
  return (importe * interesMensual) / (1 - Math.pow(1 + interesMensual, -meses));
}

/** Operación inversa: importe máximo que se puede financiar pagando `cuota` al mes. */
export function calcularImporteMaximo(cuota, tin, meses) {
  if (cuota <= 0 || meses <= 0) return 0;
  const interesMensual = tin / 12;
  if (interesMensual === 0) return cuota * meses;
  return (cuota * (1 - Math.pow(1 + interesMensual, -meses))) / interesMensual;
}

/** Cuadro mes a mes: cuánto de cada cuota es capital, cuánto intereses y qué deuda queda. */
export function calcularCuadroAmortizacion(importe, tin, meses) {
  const cuota = calcularCuota(importe, tin, meses);
  const interesMensual = tin / 12;
  const cuadro = [];
  let saldo = importe;

  for (let mes = 1; mes <= meses; mes++) {
    const intereses = saldo * interesMensual;
    const capital = cuota - intereses;
    saldo = Math.max(saldo - capital, 0);
    cuadro.push({ mes, cuota, intereses, capital, saldo });
  }
  return cuadro;
}

/** Agrupa el cuadro por años para poder dibujarlo de forma legible. */
export function resumirPorAnio(cuadro) {
  const porAnio = new Map();

  for (const { mes, capital, intereses } of cuadro) {
    const anio = Math.ceil(mes / 12);
    const acumulado = porAnio.get(anio) ?? { anio, capital: 0, intereses: 0 };
    acumulado.capital += capital;
    acumulado.intereses += intereses;
    porAnio.set(anio, acumulado);
  }

  return [...porAnio.values()].map((fila) => ({
    etiqueta: `Año ${fila.anio}`,
    capital: Math.round(fila.capital),
    intereses: Math.round(fila.intereses),
  }));
}
