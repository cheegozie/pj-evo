import clsx from "clsx";

const Card = ({ children, className, topAccent = false }) => {
  return (
    <article
      className={clsx(
        "rounded-xl border border-border bg-surface p-5",
        topAccent && "border-t-2 border-t-sienna",
        className
      )}
    >
      {children}
    </article>
  );
};

export default Card;

