import { Link } from "react-router-dom";
import Button from "../../components/ui/Button.jsx";
import VehiculoCard from "../../components/vehiculos/VehiculoCard.jsx";
import { useFavoritos } from "../../hooks/useFavoritos.js";
import "../../components/vehiculos/Vehiculos.css";

export default function FavoritosPage() {
  const { favoritos, cargado } = useFavoritos();

  return (
    <section className="container section">
      <title>Mis favoritos | FinanCoche</title>
      <Link to="/mi-cuenta">← Mi cuenta</Link>
      <h1>Mis favoritos</h1>
      {!cargado && <p className="text-muted">Cargando…</p>}
      {cargado && favoritos.length === 0 && (
        <>
          <p className="text-muted">Aún no tienes coches guardados.</p>
          <div className="acciones">
            <Button to="/comprar-coche">Elegir coche</Button>
          </div>
        </>
      )}
      <div className="coches">
        {favoritos.map((c) => <VehiculoCard key={c._id} vehiculo={c} />)}
      </div>
    </section>
  );
}
