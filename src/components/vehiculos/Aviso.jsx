export default function Aviso({ cargando, error }) {
    if (cargando) return <p className="text-muted">Cargando…</p>;
    if (error) return <p role="alert" className="auth__error">{error}</p>;
    return null;
}
