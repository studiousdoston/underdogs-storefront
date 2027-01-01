import { MessageTopic } from "@/lib/enums/message.enum";
import type { TextPageData } from "@/lib/types/textPage";
import { getContactUrl } from "@/lib/utils/contactUrl";
import { SIZE_GUIDE } from "./sizeGuide";

export const RETURNS: TextPageData = {
  path: "/returns",
  title: "Returns",
  intro: "You have 30 days to send something back.",
  parts: [
    {
      heading: "What you can return",
      text: "Anything that is not worn, not washed and still has its label.",
    },
    {
      heading: "How it works",
      text: "Write to us through Contact us, choose the topic for orders and tell us which order it is. We answer with the address to send it to.",
    },
    {
      heading: "Wrong size",
      text: [
        "Send it back and order the right size. The ",
        { name: "size guide", url: SIZE_GUIDE.path },
        " helps you choose.",
      ],
    },
    {
      heading: "Something is broken",
      text: "Write to us and tell us what is wrong. You pay nothing for the return.",
    },
  ],
  contactUrl: getContactUrl(MessageTopic.ORDER),
};
