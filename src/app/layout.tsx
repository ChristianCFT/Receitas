import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header/index";
import Footer from "../components/Footer/index";

const inter = Inter({
    variable: "--font",
    subsets: ["latin"]
})

export const metadata: Metadata = {
    title: "Receitas",
    description: "Site de receitas simples e saborosas",
    };

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="pt-BR" className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
            <body className="min-h-full flex flex-col">
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}
