export const metadata = {
  title: 'Tutor Platform',
  description: 'A modern tutor discovery app with sign-in and guest mode',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>{children}</body>
    </html>
  );
}
