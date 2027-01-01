import type { MouseEvent, ReactNode } from "react";
import styles from "./MenuPanel.module.css";

type MenuPanelProps = {
  id: string;
  isAnimated: boolean;
  onFollowLink: () => void;
  children: ReactNode;
};

// The white area under the header, as wide as the window
export function MenuPanel(props: MenuPanelProps) {
  const { id, isAnimated, onFollowLink, children } = props;

  function handleClick(event: MouseEvent) {
    if ((event.target as Element).closest("a")) onFollowLink();
  }

  return (
    <div
      id={id}
      className={`${styles.panel} ${isAnimated ? styles.animated : ""}`}
      onClick={handleClick}
    >
      <div className={styles.content}>{children}</div>
    </div>
  );
}
