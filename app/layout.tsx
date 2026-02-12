import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "idkwhat",
    description: "dunnodontaskme",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 font-outfit">
                {children}
            </body>
        </html>
    );
}
