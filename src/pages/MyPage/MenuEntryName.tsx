import { NewsDot } from "@/components/NewsDot";
import type { NewsPage } from "@/lib/types/news";

type MenuEntryNameProps = {
  name: string;
  news?: NewsPage; // shows the red dot
};

export function MenuEntryName({ name, news }: MenuEntryNameProps) {
  return news ? <NewsDot label={name} pages={[news]} /> : name;
}
