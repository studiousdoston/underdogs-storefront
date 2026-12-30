import { createContext, useContext, useState, type ReactNode } from "react";

type AuthModalContextType = {
  isOpen: boolean;
  open: () => void;
  openToLike: (productId: string) => void; // a guest clicked this product's heart
  close: () => void; // also forgets likeProductId
  likeProductId: string | null; // liked after login or signup (see pages/Auth)
};

const AuthModalContext = createContext<AuthModalContextType | undefined>(
  undefined,
);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [likeProductId, setLikeProductId] = useState<string | null>(null);

  return (
    <AuthModalContext.Provider
      value={{
        isOpen,
        open: () => setIsOpen(true),
        openToLike: (productId: string) => {
          setLikeProductId(productId);
          setIsOpen(true);
        },
        close: () => {
          setLikeProductId(null);
          setIsOpen(false);
        },
        likeProductId,
      }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error("useAuthModal must be used within AuthModalProvider");
  }
  return context;
}
