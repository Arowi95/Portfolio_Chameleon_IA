import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata = {
    title: "Portfolio Camaleón",
    description: "Portfolio inteligente que se adapta a cada oferta de trabajo.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>
                <Navbar />
                {children}
                <footer>
                    <strong>Next.js · Groq · Llama 3.3</strong> — Portfolio Camaleón
                </footer>
            </body>
        </html>
    );
}