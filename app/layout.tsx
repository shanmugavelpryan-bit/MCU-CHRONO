import Navbar from '@/components/Navbar';
import './globals.css';

// Keep the shell compatible with the navbar theme toggle.

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-[var(--foreground)] min-h-screen">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}