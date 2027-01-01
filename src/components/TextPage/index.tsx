import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Button from "@mui/joy/Button";
import { TitledPage } from "@/components/TitledPage";
import type { TextPageData } from "@/lib/types/textPage";
import { LinkedText } from "./LinkedText";
import { TextPart } from "./TextPart";
import styles from "./TextPage.module.css";

type TextPageProps = {
  page: TextPageData;
  children?: ReactNode; // between the intro and the parts
};

// Title, intro, parts with a heading, and "Contact us" if the page wants it
export function TextPage({ page, children }: TextPageProps) {
  return (
    <TitledPage title={page.title} intro={page.intro}>
      <div className={styles.parts}>
        {children}
        {page.parts.map(({ heading, text }) => (
          <TextPart key={heading} heading={heading}>
            <LinkedText text={text} />
          </TextPart>
        ))}
        {page.contactUrl && (
          <Button component={Link} to={page.contactUrl} size="lg">
            Contact us
          </Button>
        )}
      </div>
    </TitledPage>
  );
}
