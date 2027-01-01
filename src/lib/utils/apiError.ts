import { isAxiosError } from "axios";
import { Messages } from "@/lib/config";

// True when the backend answered 404 (e.g. an order that is not this member's)
export function isNotFoundError(err: unknown): boolean {
  return isAxiosError(err) && err.response?.status === 404;
}

// True when the backend refused what was sent
export function isBadRequestError(err: unknown): boolean {
  return isAxiosError(err) && err.response?.status === 400;
}

// True when the backend answered 401 (wrong login data, or the login is over)
export function isUnauthorizedError(err: unknown): boolean {
  return isAxiosError(err) && err.response?.status === 401;
}

// Text to show the customer for a failed API call
export function getApiErrorMessage(err: unknown): string {
  if (!isAxiosError(err) || !err.response) {
    return "Could not reach the store. Please try again.";
  }
  return err.response.data?.message ?? Messages.error1;
}
