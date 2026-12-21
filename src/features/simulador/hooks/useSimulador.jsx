import { useMemo, useReducer } from "react";
import {
  calcularCuota,
  calcularImporteMaximo,
  calcularCuadroAmortizacion,
  resumirPorAnio,
} from "../utils/finance.js";
import { LIMITES, ENTRADA_MAXIMA_SOBRE_PRECIO, ESTADO_INICIAL, MODOS } from "../utils/constants.js";

const limitar = (valor, min, max) => Math.min(Math.max(valor, min), max);

// La entrada tiene un máximo que depende del modo y, en modo precio, del precio elegido
function entradaMaxima({ modo, precio }) {
  return modo === MODOS.PRECIO
    ? Math.min(LIMITES.entrada.max, precio * ENTRADA_MAXIMA_SOBRE_PRECIO)
    : LIMITES.entrada.max;
}

// useReducer: varios controles dependen unos de otros (precio -> entrada),
// así que las reglas viven en un único sitio en lugar de repartirse en varios useState.
function reducer(estado, accion) {
  switch (accion.tipo) {
    case "cambiar_modo":
      return { ...estado, modo: accion.modo, entrada: limitar(estado.entrada, 0, entradaMaxima({ ...estado, modo: accion.modo })) };

    case "cambiar_campo": {
      const { min, max } = LIMITES[accion.campo];
      const siguiente = { ...estado, [accion.campo]: limitar(accion.valor, min, max) };
      return { ...siguiente, entrada: limitar(siguiente.entrada, 0, entradaMaxima(siguiente)) };
    }

    default:
      return estado;
  }
}

export default function useSimulador() {
  const [estado, dispatch] = useReducer(reducer, ESTADO_INICIAL);

  // useMemo: el cuadro de amortización tiene hasta 96 filas y solo debe
  // recalcularse cuando cambia algún dato de entrada, no en cada render.
  const resultado = useMemo(() => {
    const tin = estado.tinPct / 100;
    const { modo, plazo, entrada } = estado;

    const importeFinanciado =
      modo === MODOS.PRECIO
        ? estado.precio - entrada
        : calcularImporteMaximo(estado.cuotaDeseada, tin, plazo);

    const cuotaMensual =
      modo === MODOS.PRECIO ? calcularCuota(importeFinanciado, tin, plazo) : estado.cuotaDeseada;

    const precioCoche = modo === MODOS.PRECIO ? estado.precio : importeFinanciado + entrada;
    const totalIntereses = cuotaMensual * plazo - importeFinanciado;
    const cuadro = calcularCuadroAmortizacion(importeFinanciado, tin, plazo);

    return {
      precioCoche,
      importeFinanciado,
      cuotaMensual,
      totalIntereses,
      totalAPagar: cuotaMensual * plazo + entrada,
      datosGrafico: resumirPorAnio(cuadro),
    };
  }, [estado]);

  const cambiarCampo = (campo, valor) => dispatch({ tipo: "cambiar_campo", campo, valor });
  const cambiarModo = (modo) => dispatch({ tipo: "cambiar_modo", modo });

  return { estado, resultado, cambiarCampo, cambiarModo, entradaMaxima: entradaMaxima(estado) };
}
