import Chip from "@mui/joy/Chip";
import Typography from "@mui/joy/Typography";
import { OrderLink } from "@/components/OrderLink";
import { StoreReply } from "@/components/StoreReply";
import { WrittenText } from "@/components/WrittenText";
import type { OwnMessage } from "@/lib/types/message";
import { formatDate } from "@/lib/utils/date";
import { MESSAGE_TOPIC_NAMES } from "@/lib/utils/messageTopic";
import listStyles from "../MyPageList.module.css";

type MessageRowProps = {
  message: OwnMessage;
};

// Topic, date and order, then the text and the store's answer
export function MessageRow({ message }: MessageRowProps) {
  const { messageTopic, createdAt, orderId, messageText, messageReply } =
    message;

  return (
    <li className={`${listStyles.row} ${listStyles.stacked}`}>
      <div>
        <Typography level="title-md">
          {MESSAGE_TOPIC_NAMES[messageTopic]}
        </Typography>
        <Typography level="body-sm">
          {formatDate(createdAt)}
          {orderId && (
            <>
              {" · "}
              <OrderLink orderId={orderId} />
            </>
          )}
        </Typography>
      </div>

      <WrittenText text={messageText} />

      {messageReply ? (
        <StoreReply reply={messageReply} />
      ) : (
        <Chip size="sm" variant="soft" color="neutral">
          Waiting for an answer
        </Chip>
      )}
    </li>
  );
}
