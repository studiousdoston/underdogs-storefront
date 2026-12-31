import { useState, type DragEvent, type ReactNode } from "react";
import styles from "./PhotoDropZone.module.css";

type PhotoDropZoneProps = {
  disabled: boolean;
  onDrop: (files: File[]) => void; // never empty
  children: ReactNode;
};

// Only a mouse can drop files; the button inside does the same for everybody
export function PhotoDropZone({
  disabled,
  onDrop,
  children,
}: PhotoDropZoneProps) {
  const [isOver, setIsOver] = useState(false);

  // Without preventDefault the browser would open the dropped file
  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    setIsOver(!disabled);
  }

  // Also fires when the mouse moves onto something inside the zone
  function handleDragLeave(e: DragEvent) {
    const isInside = e.currentTarget.contains(e.relatedTarget as Node | null);
    if (!isInside) setIsOver(false);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setIsOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (!disabled && files.length > 0) onDrop(files);
  }

  return (
    <div
      className={`${styles.zone} ${isOver ? styles.over : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {children}
    </div>
  );
}
