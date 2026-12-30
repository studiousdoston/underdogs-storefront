import { useEffect, useEffectEvent, useRef } from "react";
import { embedKakaoPostcode } from "@/lib/kakaoPostcode";
import type { FoundAddress } from "@/lib/types/address";
import styles from "./AddressSearchBox.module.css";

type AddressSearchBoxProps = {
  onSelect: (found: FoundAddress) => void;
};

// Kakao puts its search into this box (the script is already loaded)
export function AddressSearchBox({ onSelect }: AddressSearchBoxProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const handleSelect = useEffectEvent(onSelect);

  useEffect(() => {
    if (!boxRef.current) return;
    return embedKakaoPostcode(boxRef.current, (found) => handleSelect(found));
  }, []);

  return <div ref={boxRef} className={styles.box} />;
}
