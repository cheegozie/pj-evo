import clsx from "clsx";

export const Input = ({ className, ...props }) => {
  return (
    <input
      className={clsx(
        "w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-cream placeholder:text-muted focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/50",
        className
      )}
      {...props}
    />
  );
};

export const Textarea = ({ className, ...props }) => {
  return (
    <textarea
      className={clsx(
        "w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-cream placeholder:text-muted focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/50",
        className
      )}
      {...props}
    />
  );
};

export const Select = ({ className, children, ...props }) => {
  return (
    <select
      className={clsx(
        "w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-cream focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/50",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
};

