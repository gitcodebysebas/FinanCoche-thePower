import { calcularCuota } from "./finance.js";
import { FINANCIACION_CATALOGO } from "./constants.js";

// Cuota financiando el 100 % y cuota dando el 20 % de entrada
export function cuotasCatalogo(precio) {
  const { tin, meses, entradaPct } = FINANCIACION_CATALOGO;
  return {
    total: calcularCuota(precio, tin, meses),
    conEntrada: calcularCuota(precio * (1 - entradaPct), tin, meses),
  };
}
