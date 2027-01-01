import { useState } from "react";
import { useNewsPage } from "@/features/news/useNewsPage";
import type { OwnMessage } from "@/lib/types/message";
import { useListPage, type LoadList } from "@/lib/useListPage";
import MessageService from "@/services/MessageService";

const MESSAGES_PER_PAGE = 10; // fixed in the backend

const messageService = new MessageService();
const loadMessages: LoadList<OwnMessage> = (page) =>
  messageService.getMyMessages(page);

// One page of my messages; loads again quietly when the store answered
export function useMyMessages() {
  const [isOutdated, setIsOutdated] = useState(false); // the last load failed
  const loadNumber = useNewsPage("messages", isOutdated);

  return useListPage(loadMessages, {
    limit: MESSAGES_PER_PAGE,
    loadNumber,
    onAnswer: setIsOutdated,
  });
}
