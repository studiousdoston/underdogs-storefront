import Skeleton from "@mui/joy/Skeleton";

type TextSkeletonProps = {
  lines?: number;
};

// As high as lines of normal text
export function TextSkeleton({ lines = 1 }: TextSkeletonProps) {
  return Array.from({ length: lines }, (_, index) => (
    <Skeleton key={index} variant="text" level="body-md" />
  ));
}
