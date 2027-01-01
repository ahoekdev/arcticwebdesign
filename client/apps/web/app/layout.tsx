import type { Metadata } from "next";
import { bodyFont } from "./font";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arctic Web Design",
  description: "Starter template for client sites",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={bodyFont.variable}>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
