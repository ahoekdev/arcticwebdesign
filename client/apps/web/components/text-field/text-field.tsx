import { Field } from "@base-ui/react/field";
import styles from "./text-field.module.css";

interface TextFieldProps extends Omit<
  Field.Control.Props,
  "className" | "style"
> {
  label: string;
  description?: string;
  error?: string;
}

export function TextField({
  label,
  description,
  error,
  disabled,
  ...props
}: TextFieldProps) {
  return (
    <Field.Root
      className={styles.field}
      disabled={disabled}
      invalid={Boolean(error)}
    >
      <Field.Label className={styles.label}>{label}</Field.Label>
      <Field.Control {...props} className={styles.input} />
      {description && (
        <Field.Description className={styles.description}>
          {description}
        </Field.Description>
      )}
      {error && (
        <Field.Error match className={styles.error}>
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
}
