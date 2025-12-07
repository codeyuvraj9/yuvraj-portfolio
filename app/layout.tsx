import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Portfolio | Yuvraj Singh Rajput",
  description: "My personal developer portfolio"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white">
        <Navbar />   {/* 🔥 Always present on every page */}
        <div> {/* spacer so content is below navbar */}
          {children}
        </div>
      </body>
    </html>
  );
}
