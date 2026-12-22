import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MochiMimi — Order your favourites",
  description: "Pesan minuman favorit dari berbagai brand dan outlet melalui MochiMimi."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
