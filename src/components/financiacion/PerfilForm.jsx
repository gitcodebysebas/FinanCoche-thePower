import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import Button from "../ui/Button.jsx";
import Campo from "../../pages/public/Campo.jsx";
import "../../pages/public/Auth.css";
import "../vehiculos/Vehiculos.css";
import { DOCUMENTOS } from "../../utils/documentos.js";

const SITUACIONES = ["Indefinido", "Temporal", "Autónomo", "Funcionario", "Pensionista"];
const texto = z.string().trim().min(1, "Obligatorio");

const esquema = z.object({
  nombre: texto,
  apellidos: texto,
  telefono: texto,
  ciudad: z.string().trim(),
  ingresosMensuales: texto.pipe(z.coerce.number("Número no válido").min(0, "No puede ser negativo")),
  situacionLaboral: z.enum(SITUACIONES, "Elige una opción"),
});

export default function PerfilForm({ perfil, onGuardar }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(esquema),
    defaultValues: Object.fromEntries(
      Object.keys(esquema.shape).map((c) => [c, String(perfil?.[c] ?? "")])
    ),
  });

  const enviar = (datos, evento) => {
    const inputs = DOCUMENTOS.map(({ tipo }) => evento.target.elements[tipo]);
    const documentos = inputs.filter((i) => i.files[0]).map((i) => ({ tipo: i.name, archivo: i.files[0] }));
    if (documentos.some((d) => d.archivo.size > 5 * 1024 * 1024)) return toast.error("Cada documento debe pesar menos de 5 MB");
    return onGuardar(datos, documentos).then((guardado) => {
      if (guardado) inputs.forEach((i) => (i.value = "")); // evita subir dos veces lo mismo
    });
  };

  return (
    <form className="card coche-form" onSubmit={handleSubmit(enviar)} noValidate>
      <Campo label="Nombre" error={errors.nombre} {...register("nombre")} />
      <Campo label="Apellidos" error={errors.apellidos} {...register("apellidos")} />
      <Campo label="Teléfono" type="tel" error={errors.telefono} {...register("telefono")} />
      <Campo label="Ciudad (opcional)" {...register("ciudad")} />
      <Campo label="Ingresos mensuales (€)" type="number" min="0" error={errors.ingresosMensuales} {...register("ingresosMensuales")} />
      <label className="auth__campo">
        Situación laboral
        <select {...register("situacionLaboral")}>
          <option value="">Elige…</option>
          {SITUACIONES.map((s) => <option key={s}>{s}</option>)}
        </select>
        {errors.situacionLaboral && <span className="auth__error">{errors.situacionLaboral.message}</span>}
      </label>
      {DOCUMENTOS.map(({ tipo, etiqueta }) => (
        <Campo
          key={tipo}
          label={perfil?.tiposDocumentos?.includes(tipo) ? `${etiqueta} ✓ subido` : etiqueta}
          type="file"
          name={tipo}
          accept="application/pdf,image/jpeg,image/png"
        />
      ))}
      <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Guardando…" : "Guardar perfil"}</Button>
    </form>
  );
}

