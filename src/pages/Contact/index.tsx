import { useState } from "react";
import { useLocation } from "react-router-dom";
import { TitledPage } from "@/components/TitledPage";
import { ContactForm } from "./ContactForm";
import { ContactSent } from "./ContactSent";

type SentMessage = {
  visit: string; // the router key of the visit it was sent in
  guestEmail: string | null; // null: a customer wrote
};

// /contact?topic=ORDER&order=<id>: the form, then the thank you. Following a
// link to this page again is a new visit, so it shows a new form
export default function Contact() {
  const { key: visit } = useLocation();
  const [sent, setSent] = useState<SentMessage | null>(null);

  return (
    <TitledPage title="Contact us">
      {sent?.visit === visit ? (
        <ContactSent guestEmail={sent.guestEmail} />
      ) : (
        <ContactForm onSent={(guestEmail) => setSent({ visit, guestEmail })} />
      )}
    </TitledPage>
  );
}
