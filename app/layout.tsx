import type { Metadata } from "next";
import { Baskervville, Bodoni_Moda, EB_Garamond, Inter, Lato, Lora, Open_Sans } from "next/font/google";
import "./globals.css";
import { SessionProvider} from 'next-auth/react'
import ToastComponent from "@/toastify/toastContainer";

// const inter = Inter({ subsets: ["latin"] });
const galamond = Lora({
    subsets:['latin'],
    weight:['400','500','600','700']
})

export const metadata: Metadata = {
  title: "Result Management System",
  description: "Proess and manage results efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SessionProvider>
        <html lang="en">
            <body className={galamond.className}>
                {children}
                <ToastComponent/>
            </body>
        </html>
    </SessionProvider>
  );
}
