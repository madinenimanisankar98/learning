import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI PERSONAL LEARNING ASSISTANT",
  description: "Learn Smarter. Understand Better. Practice More.",
};

// Applies the saved colour theme before the page paints, so there is no flash of the default colours.
const themeScript = `(function(){try{var p=localStorage.getItem("palette");if(p){document.documentElement.setAttribute("data-theme",p);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
