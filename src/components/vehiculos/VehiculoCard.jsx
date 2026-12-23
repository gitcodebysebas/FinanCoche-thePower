import { Link, useLocation } from "react-router-dom";
import Button from "../ui/Button.jsx";
import BotonFavorito from "./BotonFavorito.jsx";
import { cuotasCatalogo } from "../../features/simulador/utils/cuotasCatalogo.js";
import { FINANCIACION_CATALOGO } from "../../features/simulador/utils/constants.js";
import { formatEuro, formatEuroExacto } from "../../utils/format.js";
import "./Vehiculos.css";

export default function VehiculoCard({ vehiculo }) {
    const { _id, marca, modelo, anio, km, combustible, cambio, color, precio, imagenes } = vehiculo;
    const foto = imagenes?.[0]?.url;
    const { pathname, search } = useLocation();
    // Desde el catálogo se conservan la entrada y el plazo del simulador
    const destino = `/comprar-coche/${_id}${pathname === "/comprar-coche" ? search : ""}`;
    const cuotas = cuotasCatalogo(precio);
    const { meses, tin } = FINANCIACION_CATALOGO;

    return (
        <article className="card coche">
            <Link to={destino} className="coche__imagen" tabIndex={-1} aria-hidden="true">
                {foto ? (
                    <img className="coche__foto" src={foto} alt="" loading="lazy" />
                ) : (
                    <div className="coche__foto coche__foto--vacia">Sin foto</div>
                )}
            </Link>

            <div className="coche__cuerpo">
                <div className="coche__cabecera">
                    <h2 className="coche__titulo">{marca} {modelo}</h2>
                    <strong className="coche__precio">{formatEuro(precio)}</strong>
                </div>
                <p className="text-muted">{anio} • {combustible} • {km.toLocaleString("es-ES")} km</p>
                <p className="text-muted">{[cambio, color].filter(Boolean).join(" • ")}</p>

                <dl className="coche__cuotas">
                    <div>
                        <dt>100 % financiado</dt>
                        <dd>{formatEuroExacto(cuotas.total)}/mes</dd>
                    </div>
                    <div>
                        <dt>Con 20 % de entrada</dt>
                        <dd>{formatEuroExacto(cuotas.conEntrada)}/mes</dd>
                    </div>
                </dl>
                <small className="text-muted">{meses} meses · TIN {tin * 100} %</small>

                <div className="coche__botones">
                    <BotonFavorito coche={vehiculo} />
                    <Button to={destino}>Ver este coche</Button>
                </div>
            </div>
        </article>
    );
}
