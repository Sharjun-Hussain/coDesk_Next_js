export default function Logo({ className = "", markOnly = false }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo-mark" aria-hidden="true">
        <img
          src="/codesk-logo.webp"
          alt=""
          width={128}
          height={81}
          className="logo-mark-img"
        />
      </span>
      {!markOnly && (
        <span className="logo-word">
          Co<span>Desk</span>
        </span>
      )}
    </span>
  );
}
