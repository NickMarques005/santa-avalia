import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./ContactForm.module.scss";
import BaseForm from "@/shared/components/form/BaseForm";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { Controller } from "react-hook-form";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import {
  CONTACT_CATEGORIES,
  ContactFormData,
  useContactForm,
} from "../../hooks/useContactForm";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import { LuCircleCheck, LuSend } from "react-icons/lu";

const CATEGORY_OPTIONS: SelectDropdownOption<string>[] = CONTACT_CATEGORIES.map(
  (cat) => ({
    label: cat,
    value: cat,
  }),
);

interface ContactFormProps {
  submitted: boolean;
  isSubmitting: boolean;
  errors: ReturnType<typeof useContactForm>["errors"];
  methods: ReturnType<typeof useContactForm>["methods"];
  onSubmit: (data: ContactFormData) => Promise<void>;
  onReset: () => void;
}

const ContactForm = ({
  submitted,
  isSubmitting,
  errors,
  methods,
  onSubmit,
  onReset,
}: ContactFormProps) => {
  const { register, control } = methods;
  if (submitted) {
    return (
      <div className={styles.success}>
        <LuCircleCheck
          size={40}
          className={styles.successIcon}
          color="currentColor"
        />
        <h3 className={styles.successTitle}>Mensagem enviada!</h3>
        <p className={styles.successDesc}>
          Recebemos sua solicitação e responderemos em até 1 dia útil no e-mail
          informado.
        </p>
        <TextLink variant="red" onClick={onReset}>
          Enviar outra mensagem
        </TextLink>
      </div>
    );
  }
  return (
    <BaseForm
      methods={methods}
      onSubmit={onSubmit}
      className={styles.form}
      noValidate
    >
      <div className={styles.row}>
        <FormInputField
          id="contact-name"
          placeholder="Seu nome completo"
          showTitle
          title="Nome"
          theme="form"
          errorMessage={errors.name?.message}
          {...register("name")}
        />
        <FormInputField
          id="contact-email"
          type="email"
          placeholder="seu@email.com"
          showTitle
          title="E-mail"
          theme="form"
          errorMessage={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-category">
          Categoria
        </label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <SelectDropdown
              options={CATEGORY_OPTIONS}
              selected={field.value || undefined}
              onChange={field.onChange}
              placeholder="Selecione uma categoria"
              variant="red"
              containerDropdownStyle={{
                width: "100%",
              }}
              toggleDropdownStyle={{
                width: "100%",
              }}
            />
          )}
        />
        {errors.category && (
          <span className={styles.error}>{errors.category.message}</span>
        )}
      </div>

      <FormInputField
        id="contact-subject"
        placeholder="Resumo da sua dúvida ou problema"
        showTitle
        title="Assunto"
        theme="form"
        errorMessage={errors.subject?.message}
        {...register("subject")}
      />

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-message">
          Mensagem
        </label>
        <Controller
          name="message"
          control={control}
          render={({ field }) => (
            <FormTextAreaField
              id="contact-message"
              value={field.value}
              onChange={field.onChange}
              placeholder="Descreva sua dúvida com detalhes. Quanto mais contexto, mais rápido conseguimos ajudar."
              errorMessage={errors.message?.message}
              theme="form"
              rows={5}
            />
          )}
        />
      </div>

      <div className={styles.footer}>
        <Button
          leftIcon={LuSend}
          type="submit"
          loading={isSubmitting}
          size="md"
        >
          {isSubmitting ? "Enviando..." : "Enviar mensagem"}
        </Button>
      </div>
    </BaseForm>
  );
};

export default ContactForm;
