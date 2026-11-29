import { bookingsMock } from "../mocks/bookingsMock";
import type { CareBooking, CreateBookingInput } from "../types/careqik";

const SIMULATED_DELAY_MS = 400;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const normalizePhoneDigits = (value: string): string =>
  value.replace(/\D/g, "").slice(-10);

// In-memory store initialized from mock data for session persistence
const bookingsStore: CareBooking[] = [...bookingsMock];

/**
 * Fetches bookings for the dashboard, optionally filtered by user phone number.
 */
export const getUserBookings = async (
  phone?: string
): Promise<CareBooking[]> => {
  await delay(SIMULATED_DELAY_MS);

  if (!phone || !phone.trim()) {
    return bookingsStore.map((booking) => ({ ...booking }));
  }

  const targetDigits = normalizePhoneDigits(phone);
  return bookingsStore
    .filter((booking) => normalizePhoneDigits(booking.phone) === targetDigits)
    .map((booking) => ({ ...booking }));
};

/**
 * Creates a new booking record in the in-memory mock store.
 */
export const createBooking = async (
  input: CreateBookingInput
): Promise<CareBooking> => {
  await delay(SIMULATED_DELAY_MS);

  const newBooking: CareBooking = {
    ...input,
    id: `bk-${Date.now().toString().slice(-6)}`,
    status: "confirmed",
  };

  bookingsStore.unshift(newBooking);
  return { ...newBooking };
};
