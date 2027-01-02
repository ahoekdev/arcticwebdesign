import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { TextField } from "./text-field";

test("links the label to the input", async () => {
  const screen = await render(<TextField label="Email" />);

  await expect
    .element(screen.getByRole("textbox", { name: "Email" }))
    .toBeVisible();
});

test("shows the error and links it to the input", async () => {
  const screen = await render(
    <TextField label="Email" error="Enter a valid email address" />,
  );
  const input = screen.getByRole("textbox", { name: "Email" });

  await expect
    .element(screen.getByText("Enter a valid email address"))
    .toBeVisible();
  await expect.element(input).toBeInvalid();
  await expect
    .element(input)
    .toHaveAccessibleDescription("Enter a valid email address");
});
