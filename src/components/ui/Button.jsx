import { Link } from "react-router-dom";
import "./Button.css";

/**
 * Botón reutilizable. Si recibe `to` se comporta como enlace de React Router.
 * variant: "primary" | "ghost"
 */
export default function Button({ to, variant = "primary", children, className = "", ...props }) {
  const clases = `btn btn--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={clases} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={clases} {...props}>
      {children}
    </button>
  );
}
