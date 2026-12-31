import { User } from "lucide-react";
import IconButton from "@mui/joy/IconButton";
import { NewsDot } from "@/components/NewsDot";
import { useAuthModal } from "@/context/AuthModalContext";

type AccountButtonProps = {
  className?: string;
};

// The person icon of both headers: opens the account menu, with a dot for any news
export function AccountButton({ className }: AccountButtonProps) {
  const { open } = useAuthModal();

  return (
    <IconButton variant="plain" size="sm" className={className} onClick={open}>
      <NewsDot label="My account" icon={<User size={22} />} />
    </IconButton>
  );
}
