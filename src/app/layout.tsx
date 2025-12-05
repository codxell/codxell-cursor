import "./globals.css";


import Navbar from "@/components/Navbar";
import { Cursor } from "codxell-cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        
        <Cursor
          size={30}
          bg="magic"
          stretchSensitivity={0.10}
          smoothing={0.20}
          magneticSmoothing={0.20} />
          
        <Navbar />
        {children}
      </body>
    </html>
  );
}