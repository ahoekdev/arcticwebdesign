import preview from "@/.storybook/preview";
import { TextField } from "./text-field";

const meta = preview.meta({
  title: "Text field",
  component: TextField,
  args: { label: "Email", type: "email" },
});

export const Default = meta.story();

export const WithDescription = meta.story({
  args: { description: "We send a confirmation to this address" },
});

export const WithError = meta.story({
  args: { defaultValue: "jane", error: "Enter a valid email address" },
});

export const Disabled = meta.story({
  args: { defaultValue: "jane@example.com", disabled: true },
});
