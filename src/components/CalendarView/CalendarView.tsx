import { CalendarHeader } from "./CalendarHeader";
import { CalendarGrid } from "./CalendarGrid";
import { useCalendar } from "../hooks/useCalendar";
import { format } from "date-fns";

export const CalendarView = () => {
  const { currentMonth, nextMonth, prevMonth } = useCalendar();
  const formattedMonth = format(currentMonth, "MMMM yyyy");

  return (
    <div className="max-w-lg mx-auto p-4 shadow-lg rounded-2xl bg-white">
      <CalendarHeader
        monthLabel={formattedMonth}
        onNext={nextMonth}
        onPrev={prevMonth}
      />
      <CalendarGrid currentDate={currentMonth} />
    </div>
  );
};
