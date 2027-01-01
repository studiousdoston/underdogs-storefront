import axios from "axios";
import type { MessageInput, OwnMessage } from "@/lib/types/message";
import type { ListPage } from "@/lib/useListPage";
import { getApiErrorMessage } from "@/lib/utils/apiError";

const serverApi = import.meta.env.VITE_SERVER_API as string;

class MessageService {
  private readonly path: string;

  constructor() {
    this.path = `${serverApi}/member/messages`;
  }

  //! ------- sendMessage -------
  // With and without a login. Logs only the message of an error: the axios
  // error contains the sent name, email and text
  public async sendMessage(input: MessageInput): Promise<void> {
    try {
      await axios.post(this.path, input, { withCredentials: true });
    } catch (err) {
      console.log("ERROR, sendMessage:", getApiErrorMessage(err));
      throw err;
    }
  }

  //! ------- getMyMessages -------
  // One page (10), newest first
  public async getMyMessages(page: number): Promise<ListPage<OwnMessage>> {
    try {
      const result = await axios.get(this.path, {
        params: { page },
        withCredentials: true,
      });
      return result.data;
    } catch (err) {
      console.log("ERROR, getMyMessages:", err);
      throw err;
    }
  }
}

export default MessageService;
