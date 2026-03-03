import { FaStar } from "react-icons/fa6";

const StarRating = ({
  value = 0,
  outOf = 5,
  interactive = false,
  onChange,
  size = "text-base",
}) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: outOf }).map((_, index) => {
        const current = index + 1;
        const active = current <= Math.round(value);
        return (
          <button
            key={current}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(current)}
            className={`${size} ${active ? "text-gold" : "text-muted"} ${
              interactive ? "cursor-pointer" : "cursor-default"
            }`}
          >
            <FaStar />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;

