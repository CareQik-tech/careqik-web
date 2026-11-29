import { packagesMock } from "../mocks/packagesMock";
import type { CarePackage } from "../types/careqik";

const SIMULATED_DELAY_MS = 400;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetches all available home-healthcare and companion packages.
 */
export const getCarePackages = async (): Promise<CarePackage[]> => {
  await delay(SIMULATED_DELAY_MS);
  return [...packagesMock];
};

/**
 * Fetches a single care package by its canonical ID.
 */
export const getPackageById = async (
  id: string
): Promise<CarePackage | null> => {
  await delay(SIMULATED_DELAY_MS);
  const found = packagesMock.find((pkg) => pkg.id === id);
  return found ? { ...found } : null;
};
