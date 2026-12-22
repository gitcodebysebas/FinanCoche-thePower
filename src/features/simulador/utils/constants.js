// Límites de cada control del simulador. Un único sitio para cambiarlos.
export const LIMITES = {
  precio: { min: 5000, max: 60000, step: 500 },
  cuotaDeseada: { min: 80, max: 900, step: 10 },
  entrada: { min: 0, max: 20000, step: 100 },
  plazo: { min: 24, max: 96, step: 12 },
};

// La entrada no puede superar este porcentaje del precio
export const ENTRADA_MAXIMA_SOBRE_PRECIO = 0.5;

// Condiciones de las cuotas que se muestran en el catálogo
export const FINANCIACION_CATALOGO = { tin: 0.06, meses: 60, entradaPct: 0.2 };

export const MODOS = {
  PRECIO: "precio", // Sé qué coche quiero y cuánto cuesta
  CUOTA: "cuota", // Sé cuánto puedo pagar al mes
};

export const ESTADO_INICIAL = {
  modo: MODOS.PRECIO,
  precio: 18000,
  cuotaDeseada: 250,
  entrada: 3000,
  plazo: FINANCIACION_CATALOGO.meses,
  tinPct: FINANCIACION_CATALOGO.tin * 100, // interés fijo
};
