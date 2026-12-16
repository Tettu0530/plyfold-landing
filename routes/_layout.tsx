import "../styles/tailwind.css";
import type { LayoutProps } from "@nowaki-dev/runtime";

export const meta = {
  openGraph: { siteName: "Plyfold" },
};

export const head = `<link rel="icon" type="image/png" href="/icon.png">`;

export default function RootLayout({ children }: LayoutProps) {
  return <div class="min-h-dvh">{children}</div>;
}
