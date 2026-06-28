export const metadata = {
  title: 'RapYard',
  description: 'Next.js 14 + Cloudflare Workers deployment',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
