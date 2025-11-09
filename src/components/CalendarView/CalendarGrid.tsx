import { eachDayOfInterval, endOfMonth, startOfMonth, startOfWeek, endOfWeek, isSameMonth, format } from "date-fns";

export const CalendarGrid = ({ currentDate }: { currentDate: Date }) => {
  const startMonth = startOfMonth(currentDate);
  const endMonth = endOfMonth(currentDate);

  const startDate = startOfWeek(startMonth, { weekStartsOn: 0 });
  const endDate = endOfWeek(endMonth, { weekStartsOn: 0 });

  const days: Date[] = eachDayOfInterval({ start: startDate, end: endDate });

  return (
    <div className="mt-4">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 text-center font-semibold text-gray-600 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-2 text-center">
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className={`p-3 rounded-lg ${
              isSameMonth(day, currentDate)
                ? "bg-blue-50 text-gray-800"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            {format(day, "d")}
          </div>
        ))}
      </div>
    </div>
  );
};
