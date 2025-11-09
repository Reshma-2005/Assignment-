import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./UI/Button";

export const CalendarHeader = ({
  monthLabel,
  onPrev,
  onNext,
}: {
  monthLabel: string;
  onPrev: () => void;
  onNext: () => void;
}) => (
  <div className="flex justify-between items-center mb-4">
    <Button
      onClick={onPrev}
      className="p-2"
      aria-label="Previous month"
      title="Previous month"
    >
      <ChevronLeft aria-hidden="true" />
    </Button>

    <h2 className="text-xl font-semibold text-gray-800">{monthLabel}</h2>

    <Button
      onClick={onNext}
      className="p-2"
      aria-label="Next month"
      title="Next month"
    >
      <ChevronRight aria-hidden="true" />
    </Button>
  </div>
);
