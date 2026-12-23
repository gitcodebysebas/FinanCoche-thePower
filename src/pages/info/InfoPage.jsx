import "./InfoPage.css";

// Plantilla común para las páginas de texto del pie
export default function InfoPage({ titulo, intro, secciones }) {
  return (
    <section className="container section info">
      <title>{`${titulo} | FinanCoche`}</title>
      <h1>{titulo}</h1>
      <p className="text-muted">{intro}</p>
      {secciones.map(({ subtitulo, texto }) => (
        <article key={subtitulo} className="card">
          <h2>{subtitulo}</h2>
          <p>{texto}</p>
        </article>
      ))}
      <p className="text-muted">FinanCoche es un proyecto académico: no ofrece productos financieros reales.</p>
    </section>
  );
}
