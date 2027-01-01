import { useAppSelector } from "@/hooks";
import type { Member } from "@/lib/types/member";

// Who writes the message. "checking": the login check still runs
export type Sender =
  | { kind: "checking" }
  | { kind: "guest" }
  | { kind: "customer"; member: Member };

export function useSender(): Sender {
  const { user, status } = useAppSelector((state) => state.member);
  if (user) return { kind: "customer", member: user };
  const isChecking = status === "idle" || status === "loading";
  return { kind: isChecking ? "checking" : "guest" };
}
