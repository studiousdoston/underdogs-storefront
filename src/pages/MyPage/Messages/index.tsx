import { ListArea } from "@/components/ListArea";
import { useListArea } from "@/components/ListArea/useListArea";
import { MessageWithLink } from "@/components/MessageWithLink";
import { Pagination } from "@/components/Pagination";
import { CONTACT_URL } from "@/lib/utils/contactUrl";
import { MyPageSection } from "../MyPageSection";
import { MessageList } from "./MessageList";
import { useMyMessages } from "./useMyMessages";

export function Messages() {
  const { page, setPage, loading, failed, items, total, totalPages, retry } =
    useMyMessages();
  const { listRef, minHeight, handlePage, handleRetry } = useListArea({
    loading,
    setPage,
    retry,
  });

  if (total === 0) {
    return (
      <MyPageSection title="My messages">
        <MessageWithLink
          text="You have no messages yet. Do you have a question? Write to us."
          to={CONTACT_URL}
          linkText="Contact us"
        />
      </MyPageSection>
    );
  }
  return (
    <MyPageSection title="My messages">
      <ListArea
        ref={listRef}
        minHeight={minHeight}
        label={`My messages, page ${page}`}
        loading={loading}
      >
        <MessageList
          messages={items}
          loading={loading}
          failed={failed}
          onRetry={handleRetry}
        />
      </ListArea>
      <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
    </MyPageSection>
  );
}
