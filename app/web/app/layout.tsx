import type { Metadata } from "next";
import {Poppins} from "next/font/google"
import "./globals.css";
import Sidebar from "@/components/sidebar";


const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "N1vora",
  description: "A productivity app designed for discipline enthusiasts to manage daily tasks and monitor progress.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full min-w-full flex flex-col ">
        <div className="flex flex-row flex-1">
          <div className="flex items-center">
            <Sidebar/>
          </div>
          <main className="flex">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
