import "./globals.css";
import { DinoSprite } from "@/components/Dino";

export const metadata = {
  title: "emptydinoproj · Overclocked",
  description: "A README.md shipping and idea brainstorming program. Think, write, ship. No code needed.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><DinoSprite />{children}</body>
    </html>
  );
}
