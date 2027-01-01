import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Typography from "@mui/joy/Typography";
import { FilterButtons } from "@/components/FilterButtons";
import { SizeGuideTable } from "@/components/SizeGuideTable";
import type { SizeGuide } from "@/lib/types/sizeGuide";
import { useLengthUnit } from "@/lib/useLengthUnit";
import { getMeasureNote, UNIT_OPTIONS } from "@/lib/utils/sizeGuide";
import styles from "./SizeGuide.module.css";

const TITLE_ID = "size-guide-title";

type SizeGuideModalProps = {
  guide: SizeGuide;
  isForShoes: boolean;
  selectedSize: string | null;
  isOpen: boolean;
  onClose: () => void;
};

// Joy's Modal closes on Escape and a click outside, and gives the focus back
export function SizeGuideModal({
  guide,
  isForShoes,
  selectedSize,
  isOpen,
  onClose,
}: SizeGuideModalProps) {
  const { unit, changeUnit } = useLengthUnit();

  return (
    <Modal open={isOpen} onClose={onClose}>
      <ModalDialog
        aria-labelledby={TITLE_ID}
        sx={{ width: 640, maxWidth: "calc(100vw - 32px)", overflow: "auto" }}
      >
        <ModalClose aria-label="Close" />
        <Typography id={TITLE_ID} component="h2" level="title-lg">
          Size guide
        </Typography>
        <div className={styles.intro}>
          <div>
            <Typography level="title-sm">{guide.title}</Typography>
            <Typography level="body-sm">
              {getMeasureNote(isForShoes, unit)}
            </Typography>
          </div>
          <FilterButtons
            label="Unit"
            options={UNIT_OPTIONS}
            value={unit}
            onChange={changeUnit}
          />
        </div>
        <SizeGuideTable guide={guide} unit={unit} selectedSize={selectedSize} />
      </ModalDialog>
    </Modal>
  );
}
