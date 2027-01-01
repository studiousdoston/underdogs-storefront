import type { MessageInput } from "@/lib/types/message";
import { isBadRequestError } from "@/lib/utils/apiError";
import { isSessionError } from "@/lib/utils/sessionErrors";
import MemberService from "@/services/MemberService";
import MessageService from "@/services/MessageService";

const messageService = new MessageService();
const memberService = new MemberService();

// Asks with a request that needs a login. If it is over, lib/sessionGuard.ts
// logs the customer out here too, and this throws its error
async function throwIfLoginIsOver() {
  try {
    await memberService.getMe();
  } catch (err) {
    if (isSessionError(err)) throw err;
  }
}

// The backend takes a customer whose login is gone for a guest and refuses the
// message, because the name is missing: 400, not 401
export async function sendContactMessage(
  input: MessageInput,
  isGuest: boolean,
): Promise<void> {
  try {
    await messageService.sendMessage(input);
  } catch (err) {
    if (!isGuest && isBadRequestError(err)) await throwIfLoginIsOver();
    throw err;
  }
}
