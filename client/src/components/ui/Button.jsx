import clsx from "clsx";

const variants = {
  primary:
    "bg-sienna text-white hover:bg-copper border border-sienna shadow-copper",
  secondary:
    "bg-transparent text-copper border border-copper hover:bg-copper hover:text-white",
  ghost: "bg-transparent text-cream border border-border hover:bg-surface-2",
};

const Button = ({
  children,
  variant = "primary",
  className,
  type = "button",
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

