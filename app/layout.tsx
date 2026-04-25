import type { Metadata } from "next";
import "./globals.css";
import AppSessionProvider from "./session-provider";

export const metadata: Metadata = {
  title: "CS391 OAuth App",
  description: "Simple Google OAuth application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppSessionProvider>{children}</AppSessionProvider>
      </body>
    </html>
  );
}
