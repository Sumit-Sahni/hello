import type { Metadata } from "next";
import "./globals.css";
import DisableInspect from "./components/disable/DisableInspect";

export const metadata: Metadata = {
  title: "CLIMATHER ™",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {/* <DisableInspect /> */}
        {children}
      </body>
    </html>
  );
}
