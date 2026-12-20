const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const euroConDecimales = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// 18000 -> "18.000 €"
export const formatEuro = (valor) => euro.format(valor);

// 245.5 -> "245,50 €"
export const formatEuroExacto = (valor) => euroConDecimales.format(valor);

// 7.9 -> "7,90 %"
export const formatPorcentaje = (valor) =>
  `${valor.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
