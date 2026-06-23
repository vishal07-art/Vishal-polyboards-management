import './globals.css';

export const metadata = {
  title: 'Vishal Polyboards — Management System',
  description: 'Employees, production, materials, billing & payments management system.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
