import { isAxiosError } from "axios";
import { Messages } from "@/lib/config";

// Text to show the customer for a failed API call
export function getApiErrorMessage(err: unknown): string {
  if (!isAxiosError(err) || !err.response) {
    return "Could not reach the store. Please try again.";
  }
  return err.response.data?.message ?? Messages.error1;
}
