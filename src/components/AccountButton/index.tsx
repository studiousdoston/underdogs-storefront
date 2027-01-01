import { User } from "lucide-react";
import IconButton from "@mui/joy/IconButton";
import { NewsDot } from "@/components/NewsDot";
import { useAuthModal } from "@/context/AuthModalContext";

// The person icon of the header: opens the account menu, with a dot for any news
export function AccountButton() {
  const { open } = useAuthModal();

  return (
    <IconButton variant="plain" size="sm" onClick={open}>
      <NewsDot label="My account" icon={<User size={22} />} />
    </IconButton>
  );
}
