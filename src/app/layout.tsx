import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ResumeNova AI — World-Class AI Resume Builder',
  description:
    'Build premium ATS-optimized resumes with real AI assistance, modern templates, and live editing. The most powerful AI resume builder for your career.',
  keywords: 'AI resume builder, ATS resume, resume templates, professional resume, career tools',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
