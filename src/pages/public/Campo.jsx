export default function Campo({ label, error, ...props }) {
    return (
        <label className="auth__campo">
        {label}
        <input aria-invalid={Boolean(error)} {...props} />
        {error && <span className="auth__error">{error.message}</span>}
        </label>
    );
}
