import "./globals.css";
export const metadata = {
  title: "handoverkit | Sam Divin",
  description: "Inspectable guarantees. Professional engineering.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
