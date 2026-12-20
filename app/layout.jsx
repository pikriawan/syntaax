import { Inter, Poppins } from "next/font/google";
import { ErudaNoSSR } from "@/components/eruda-no-ssr";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap"
});

const poppins = Poppins({
    weight: ["500"],
    subsets: ["latin"],
    variable: "--font-poppins",
    display: "swap"
});

export const metadata = {
    title: "Syntaax",
    description: "Instant HTML, CSS, JS Playground"
};

export const viewport = {
    themeColor: "#09090B"
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
            <body className="bg-zinc-950 text-zinc-50">
                {children}
                {process.env.NODE_ENV === "development" && <ErudaNoSSR />}
            </body>
        </html>
    );
}
