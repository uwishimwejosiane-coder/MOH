export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  ...props
}) {
  const styles =
    variant === "ghost"
      ? "text-brand-primary hover:bg-brand-primary/10"
      : variant === "secondary"
        ? "bg-brand-secondary text-white hover:bg-brand-secondary/90"
        : "bg-brand-primary text-white hover:bg-brand-primary/90";
  const sizes =
    size === "sm"
      ? "px-3 py-1.5 text-xs"
      : size === "lg"
        ? "px-5 py-3 text-base"
        : "px-4 py-2 text-sm";
  const disabledStyles = disabled ? "opacity-60 cursor-not-allowed" : "";

  return (
    <button
      type={type}
      disabled={disabled}
      className={`rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-0 ${sizes} ${styles} ${disabledStyles}`}
      {...props}
    >
      {children}
    </button>
  );
}
