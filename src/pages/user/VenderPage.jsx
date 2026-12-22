import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import VehiculoForm from "../../components/vehiculos/VehiculoForm.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { inicioSegunRol } from "../../context/authContext.js";
import { venderVehiculo } from "../../services/vehiculos.js";
import { mensajeError } from "../../services/http.js";

export default function VenderPage() {
    const navigate = useNavigate();
    const { usuario } = useAuth();

    const guardar = async (datos, fotos) => {
        try {
            await venderVehiculo(datos, fotos);
            toast.success("Coche enviado. Queda pendiente de revisión");
            navigate(inicioSegunRol(usuario));
        } catch (e) {
            toast.error(mensajeError(e));
        }
    };

    return (
        <section className="container section">
        <h1>Vender coche</h1>
        <p className="text-muted">Un administrador lo revisará antes de publicarlo.</p>
        <VehiculoForm conFotos textoBoton="Enviar a revisión" onGuardar={guardar} />
        </section>
    );
}