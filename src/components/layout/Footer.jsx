import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          <strong>FinanCoche</strong> © {new Date().getFullYear()}
        </p>
        <p className="text-muted">
          Las simulaciones son orientativas y no constituyen una oferta vinculante.
        </p>
      </div>
    </footer>
  );
}
