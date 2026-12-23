import Button from "../../components/ui/Button.jsx";
import RangeField from "../../components/ui/RangeField.jsx";
import ModoSelector from "../../features/simulador/components/ModoSelector.jsx";
import ResultadoPanel from "../../features/simulador/components/ResultadoPanel.jsx";
import GraficoAmortizacion from "../../features/simulador/components/GraficoAmortizacion.jsx";
import useSimulador from "../../features/simulador/hooks/useSimulador.js";
import { LIMITES, MODOS } from "../../features/simulador/utils/constants.js";
import { formatEuro, formatPorcentaje } from "../../utils/format.js";
import "./SimuladorPage.css";

const formatearPlazo = (meses) => `${meses} meses`;

export default function SimuladorPage() {
  const { estado, resultado, cambiarCampo, cambiarModo, entradaMaxima } = useSimulador();
  const enModoPrecio = estado.modo === MODOS.PRECIO;

  return (
    <div className="container section simulador">
      <header className="simulador__cabecera">
        <span className="eyebrow">Simulador de financiación</span>
        <h1>Empieza por lo que puedes pagar al mes</h1>
        <p className="text-muted">
          Ajusta los datos y ve al instante cuánto pagarías. Sin registrarte y sin compromiso.
        </p>
      </header>

      <div className="simulador__rejilla">
        <div className="simulador__controles card">
          <ModoSelector modo={estado.modo} onChange={cambiarModo} />

          {enModoPrecio ? (
            <RangeField
              label="Precio del coche"
              value={estado.precio}
              {...LIMITES.precio}
              onChange={(valor) => cambiarCampo("precio", valor)}
              formatear={formatEuro}
            />
          ) : (
            <RangeField
              label="Cuota mensual que puedes pagar"
              value={estado.cuotaDeseada}
              {...LIMITES.cuotaDeseada}
              onChange={(valor) => cambiarCampo("cuotaDeseada", valor)}
              formatear={formatEuro}
              ayuda="Una referencia habitual es no superar el 30 % de tus ingresos mensuales."
            />
          )}

          <RangeField
            label="Entrada"
            value={estado.entrada}
            min={LIMITES.entrada.min}
            max={entradaMaxima}
            step={LIMITES.entrada.step}
            onChange={(valor) => cambiarCampo("entrada", valor)}
            formatear={formatEuro}
          />

          <RangeField
            label="Plazo"
            value={estado.plazo}
            {...LIMITES.plazo}
            onChange={(valor) => cambiarCampo("plazo", valor)}
            formatear={formatearPlazo}
          />

          <p className="text-muted">Tipo de interés fijo: {formatPorcentaje(estado.tinPct)} TIN</p>
        </div>

        <div className="simulador__resultados">
          <ResultadoPanel modo={estado.modo} plazo={estado.plazo} resultado={resultado} />
          <Button to={`/comprar-coche?precioMax=${Math.round(resultado.precioCoche)}&entrada=${estado.entrada}&plazo=${estado.plazo}`}>
            Ver coches para financiar
          </Button>
          <Button
            variant="ghost"
            to={`/financiar-mi-coche?precio=${Math.round(resultado.precioCoche)}&entrada=${estado.entrada}&plazo=${estado.plazo}`}
          >
            Solo financiar
          </Button>
          <GraficoAmortizacion datos={resultado.datosGrafico} />
        </div>
      </div>
    </div>
  );
}
