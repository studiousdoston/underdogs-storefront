import Typography from "@mui/joy/Typography";
import { LoadError } from "@/components/LoadError";
import type { OwnMessage } from "@/lib/types/message";
import listStyles from "../MyPageList.module.css";
import { MessageRow } from "./MessageRow";

type MessageListProps = {
  messages: OwnMessage[]; // one page
  loading: boolean;
  failed: boolean;
  onRetry: () => void;
};

export function MessageList({
  messages,
  loading,
  failed,
  onRetry,
}: MessageListProps) {
  if (loading) {
    return (
      <Typography level="body-md" role="status">
        Loading...
      </Typography>
    );
  }
  if (failed) return <LoadError what="your messages" onRetry={onRetry} />;

  return (
    <ul className={listStyles.list}>
      {messages.map((message) => (
        <MessageRow key={message._id} message={message} />
      ))}
    </ul>
  );
}
