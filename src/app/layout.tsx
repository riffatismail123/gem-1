import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tech Food Blog - Where Code Meets Cuisine",
  description: "Discover recipes enhanced with technology - AI cooking, IoT kitchen, and more!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50`}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="grow">{children}</main>
          <footer className="bg-linear-to-r from-green-900 to-blue-900 text-white py-8 mt-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">🍳 Tech Food Blog</h3>
                  <p className="text-green-200">
                    Cooking meets technology in this innovative blog exploring the future of food.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4">Tech Topics</h4>
                  <ul className="space-y-2">
                    <li><a href="/about#ai" className="text-green-200 hover:text-white">🤖 AI Cooking</a></li>
                    <li><a href="/about#iot" className="text-green-200 hover:text-white">🔗 IoT Kitchen</a></li>
                    <li><a href="/about#blockchain" className="text-green-200 hover:text-white">⛓️ Food Blockchain</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
                  <div className="flex space-x-4">
                    <a href="/" className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700">Home</a>
                    <a href="/about" className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700">About</a>
                    <a href="/contact" className="px-4 py-2 bg-orange-600 rounded-lg hover:bg-orange-700">Contact</a>
                  </div>
                </div>
              </div>
              <div className="border-t border-green-700 mt-8 pt-6 text-center text-green-300">
                <p>© 2024 Tech Food Blog. All recipes are open-source and tech-enhanced!</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}