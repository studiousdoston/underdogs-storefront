import Typography from "@mui/joy/Typography";
import { WrittenText } from "@/components/WrittenText";
import type { Reply } from "@/lib/types/reply";
import { formatDate } from "@/lib/utils/date";
import styles from "./StoreReply.module.css";

type StoreReplyProps = {
  reply: Reply;
};

export function StoreReply({ reply }: StoreReplyProps) {
  return (
    <div className={styles.reply}>
      <Typography level="title-sm">
        Reply from the store · {formatDate(reply.repliedAt)}
      </Typography>
      <WrittenText text={reply.text} level="body-sm" />
    </div>
  );
}
