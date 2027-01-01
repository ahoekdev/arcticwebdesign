import { Button as BaseButton } from "@base-ui/react/button";
import styles from "./button.module.css";

interface ButtonProps extends Omit<BaseButton.Props, "className"> {
  variant?: "primary" | "secondary";
}

/** In a form, set type="submit" yourself. For links, use <a> or <Link>. */
export function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <BaseButton {...props} className={styles.button} data-variant={variant} />
  );
}
