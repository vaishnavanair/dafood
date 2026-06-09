import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Children } from "react";

export const metadata = {
  title: 'DaFood! | Quick Food Delivery',
  description: `Order your favourite food instantly`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}