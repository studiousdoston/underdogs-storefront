import Typography from "@mui/joy/Typography";
import type { MyReview } from "@/lib/types/review";
import { formatDate } from "@/lib/utils/date";
import styles from "./StoreReply.module.css";

type StoreReplyProps = {
  reply: NonNullable<MyReview["reviewReply"]>;
};

export function StoreReply({ reply }: StoreReplyProps) {
  return (
    <div className={styles.reply}>
      <Typography level="title-sm">
        Reply from the store · {formatDate(reply.repliedAt)}
      </Typography>
      <Typography level="body-sm" className={styles.text}>
        {reply.text}
      </Typography>
    </div>
  );
}
