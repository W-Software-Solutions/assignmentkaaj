import { GanttChartSquare } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="LoanLens logo">
      <GanttChartSquare className="h-6 w-6 text-primary" />
      <span className="font-semibold text-lg text-primary">LoanLens</span>
    </div>
  );
}
