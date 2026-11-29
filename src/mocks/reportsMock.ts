import type { VisitReport } from "../types/careqik";

export const reportsMock: VisitReport[] = [
  {
    id: "rep-5001",
    bookingId: "bk-1002",
    patientName: "Sulochana Iyer",
    nurseName: "Anjali Nair, B.Sc Nursing",
    visitDate: "2026-11-28",
    vitals: {
      bloodPressure: "126/80 mmHg",
      heartRate: 76,
      spo2: 98,
      temperature: "98.4 °F",
    },
    notes:
      "Patient was alert, comfortable, and well hydrated. Morning antihypertensive and diabetes medications verified against prescription. Weekly pill organizer refilled.",
    nextVisitDate: "2026-12-12",
  },
  {
    id: "rep-5002",
    bookingId: "bk-1001",
    patientName: "Rameshwar Sharma",
    nurseName: "Priya Deshmukh, GNM",
    visitDate: "2026-11-29",
    vitals: {
      bloodPressure: "132/84 mmHg",
      heartRate: 80,
      spo2: 97,
      temperature: "98.6 °F",
    },
    notes:
      "Post-operative knee dressing inspected; incision site is clean and dry with no signs of redness or discharge. Assisted patient with short indoor walker mobilization.",
    nextVisitDate: "2026-11-30",
  },
];
