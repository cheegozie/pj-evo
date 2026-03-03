import clsx from "clsx";

const colorMap = {
  pending: "bg-amber-600/20 text-amber-300 border-amber-700/40",
  diagnosed: "bg-blue-600/20 text-blue-300 border-blue-700/40",
  "in-repair": "bg-purple-600/20 text-purple-300 border-purple-700/40",
  completed: "bg-emerald-600/20 text-emerald-300 border-emerald-700/40",
  cancelled: "bg-red-600/20 text-red-300 border-red-700/40",
  new: "bg-emerald-600/20 text-emerald-300 border-emerald-700/40",
  used: "bg-orange-600/20 text-orange-300 border-orange-700/40",
  default: "bg-surface-2 text-muted border-border",
};

const Badge = ({ label, tone = "default", className }) => {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium capitalize",
        colorMap[tone] || colorMap.default,
        className
      )}
    >
      {label}
    </span>
  );
};

export default Badge;

