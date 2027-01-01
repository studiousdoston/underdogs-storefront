import { useState } from "react";

// Photos that could not be loaded, so the next visit keeps no space for them
const missingPhotos = new Set<string>();

type OptionalPhotoProps = {
  src: string;
  className?: string;
  position?: string; // object-position, if the class has none
};

// A photo beside text that already says what it shows (so no alt text). If it
// can't be loaded, it is removed with its space
export function OptionalPhoto(props: OptionalPhotoProps) {
  const { src, className, position } = props;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (failedSrc === src || missingPhotos.has(src)) return null;

  function handleMissing() {
    missingPhotos.add(src);
    setFailedSrc(src);
  }

  return (
    <img
      src={src}
      alt=""
      className={className}
      style={{ objectPosition: position }}
      onError={handleMissing}
    />
  );
}
