import { reportsMock } from "../mocks/reportsMock";
import type { VisitReport } from "../types/careqik";

const SIMULATED_DELAY_MS = 400;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetches a single visit report by report ID or associated booking ID.
 */
export const getVisitReportById = async (
  id: string
): Promise<VisitReport | null> => {
  await delay(SIMULATED_DELAY_MS);
  const found = reportsMock.find(
    (report) => report.id === id || report.bookingId === id
  );
  return found ? { ...found, vitals: { ...found.vitals } } : null;
};
