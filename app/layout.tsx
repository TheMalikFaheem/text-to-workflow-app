import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Workflow Maker",
    description: "Convert text to flowcharts instantly",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
