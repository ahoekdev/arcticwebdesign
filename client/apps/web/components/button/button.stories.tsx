import preview from "@/.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  title: "Button",
  component: Button,
  args: { children: "Save" },
});

export const Primary = meta.story();

export const Secondary = meta.story({
  args: { variant: "secondary" },
});

export const Disabled = meta.story({
  args: { disabled: true },
});
