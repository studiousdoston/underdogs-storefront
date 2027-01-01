import { SelectField } from "@/components/SelectField";
import { SendForm } from "@/components/SendForm";
import { TextAreaField } from "@/components/TextAreaField";
import { MessageTopic } from "@/lib/enums/message.enum";
import { MAX_MESSAGE_TEXT } from "@/lib/utils/contactForm";
import { MESSAGE_TOPIC_OPTIONS } from "@/lib/utils/messageTopic";
import { AnswerNote } from "./AnswerNote";
import { OrderField } from "./OrderField";
import { SenderFields } from "./SenderFields";
import { useContactForm } from "./useContactForm";
import { useSender } from "./useSender";

type ContactFormProps = {
  onSent: (guestEmail: string | null) => void;
};

export function ContactForm({ onSent }: ContactFormProps) {
  const sender = useSender();
  const {
    formRef,
    topic,
    orderId,
    values,
    errors,
    error,
    sending,
    setField,
    chooseTopic,
    chooseOrder,
    submit,
  } = useContactForm(sender, onSent);

  return (
    <SendForm
      ref={formRef}
      intro={<AnswerNote sender={sender} />}
      error={error}
      sending={sending}
      disabled={sender.kind === "checking"}
      buttonText="Send message"
      onSubmit={submit}
    >
      <SelectField
        label="What is it about?"
        required
        value={topic}
        options={MESSAGE_TOPIC_OPTIONS}
        placeholder="Choose a topic"
        error={errors.topic}
        onChange={chooseTopic}
      />
      {topic === MessageTopic.ORDER && (
        <OrderField
          sender={sender}
          orderId={orderId}
          orderNumber={values.orderNumber}
          errors={errors}
          onOrderChange={chooseOrder}
          onNumberChange={(value) => setField("orderNumber", value)}
        />
      )}
      <TextAreaField
        label="Message"
        required
        value={values.text}
        maxLength={MAX_MESSAGE_TEXT}
        error={errors.text}
        onChange={(value) => setField("text", value)}
      />
      <SenderFields
        sender={sender}
        values={values}
        errors={errors}
        onChange={setField}
      />
    </SendForm>
  );
}
