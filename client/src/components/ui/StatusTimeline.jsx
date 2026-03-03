import clsx from "clsx";
import { repairStatusFlow } from "../../utils/constants";

const StatusTimeline = ({ currentStatus = "pending" }) => {
  const currentIndex = repairStatusFlow.indexOf(currentStatus);

  return (
    <div className="space-y-3">
      {repairStatusFlow.map((status, index) => {
        const completed = currentIndex >= index;
        return (
          <div key={status} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <span
                className={clsx(
                  "mt-1 h-3.5 w-3.5 rounded-full border",
                  completed
                    ? "border-copper bg-copper shadow-copper"
                    : "border-border bg-surface-2"
                )}
              />
              {index !== repairStatusFlow.length - 1 ? (
                <span className="mt-1 h-10 w-px bg-border" />
              ) : null}
            </div>
            <p className={clsx("capitalize", completed ? "text-cream" : "text-muted")}>{status}</p>
          </div>
        );
      })}
    </div>
  );
};

export default StatusTimeline;

