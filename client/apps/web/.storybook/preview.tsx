import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";
import { bodyFont } from "@/app/font";
import "@/app/globals.css";

// The same as in app/layout.tsx
document.documentElement.classList.add(bodyFont.variable);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  tags: ["autodocs"],
});
