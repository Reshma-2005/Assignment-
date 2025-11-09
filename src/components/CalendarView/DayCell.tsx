import { isSameMonth, isToday, format } from "date-fns";
import clsx from "clsx";

interface DayCellProps {
  day: Date;
  currentDate: Date;
}

export const DayCell = ({ day, currentDate }: DayCellProps) => {
  const outsideMonth = !isSameMonth(day, currentDate);
  const today = isToday(day);

  return (
    <div
      className={clsx(
        "border border-neutral-200 h-32 p-2 transition-colors cursor-pointer select-none",
        !outsideMonth && !today && "hover:bg-neutral-50"
      )}
    >
      <div className="flex justify-between items-start mb-1">
        {today ? (
          <span className="w-6 h-6 bg-primary-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
            {format(day, "d")}
          </span>
        ) : (
          <span
            className={clsx(
              "text-sm font-medium",
              outsideMonth ? "text-gray-400" : "text-neutral-900"
            )}
          >
            {format(day, "d")}
          </span>
        )}
      </div>
    </div>
  );
};
