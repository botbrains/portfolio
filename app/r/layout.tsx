import "@/app/globals.css";

export const metadata = {
  title: "Recruiter view | Donovan Roberts",
  robots: { index: false, follow: false },
};

export default function RecruiterLinkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
