import { Button as BaseButton } from "@base-ui/react/button";
import styles from "./button.module.css";

interface ButtonProps extends Omit<BaseButton.Props, "className" | "style"> {
  variant?: "primary" | "secondary";
}

export function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <BaseButton {...props} className={styles.button} data-variant={variant} />
  );
}
