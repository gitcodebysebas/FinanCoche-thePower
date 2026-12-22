import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import Button from "../ui/Button.jsx";
import Campo from "../../pages/public/Campo.jsx";
import "../../pages/public/Auth.css";
import "./Vehiculos.css";

const COMBUSTIBLES = ["Gasolina", "Diésel", "Híbrido", "Eléctrico"];
const CAMBIOS = ["Manual", "Automático"];

const texto = z.string().trim().min(1, "Obligatorio");
const numero = (min, max = Number.MAX_SAFE_INTEGER) =>
    texto.pipe(z.coerce.number("Número no válido").min(min, `Mínimo ${min}`).max(max, `Máximo ${max}`));

const esquema = z.object({
    matricula: texto,
    marca: texto,
    modelo: texto,
    anio: numero(1990, new Date().getFullYear() + 1),
    km: numero(0),
    precio: numero(0),
    color: z.string().trim(),
    combustible: z.enum(COMBUSTIBLES),
    cambio: z.enum(CAMBIOS),
});

const CAMPOS = [
    ["matricula", "Matrícula"],
    ["marca", "Marca"],
    ["modelo", "Modelo"],
    ["anio", "Año", "number"],
    ["km", "Kilómetros", "number"],
    ["precio", "Precio (€)", "number"],
    ["color", "Color (opcional)"],
];

// Sirve para vender (con fotos) y para editar (sin fotos)
export default function VehiculoForm({ inicial, conFotos = false, textoBoton, onGuardar }) {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(esquema),
        defaultValues: Object.fromEntries(
        Object.keys(esquema.shape).map((c) => [c, String(inicial?.[c] ?? "")])
        ),
    });

    const enviar = (datos, evento) => {
        const fotos = conFotos ? [...evento.target.elements.fotos.files] : [];
        if (conFotos && (fotos.length < 1 || fotos.length > 6)) return toast.error("Sube de 1 a 6 fotos");
        if (fotos.some((f) => f.size > 5 * 1024 * 1024)) return toast.error("Cada foto debe pesar menos de 5 MB");
        return onGuardar(datos, fotos);
    };

    const desplegable = (nombre, label, opciones) => (
        <label className="auth__campo">
        {label}
        <select {...register(nombre)}>
            <option value="">Elige…</option>
            {opciones.map((o) => <option key={o}>{o}</option>)}
        </select>
        {errors[nombre] && <span className="auth__error">Elige una opción</span>}
        </label>
    );

    return (
        <form className="card coche-form" onSubmit={handleSubmit(enviar)} noValidate>
        {CAMPOS.map(([nombre, label, type = "text"]) => (
            <Campo key={nombre} label={label} type={type} error={errors[nombre]} {...register(nombre)} />
        ))}
        {desplegable("combustible", "Combustible", COMBUSTIBLES)}
        {desplegable("cambio", "Cambio", CAMBIOS)}
        {conFotos && (
            <Campo label="Fotos (1 a 6)" type="file" name="fotos" multiple accept="image/jpeg,image/png,image/webp" />
        )}
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Guardando…" : textoBoton}</Button>
        </form>
    );
}
