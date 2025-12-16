/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/utils.ts
import { clsx } from "clsx";

export function cn(...inputs: any[]) {
  return clsx(inputs);
}
