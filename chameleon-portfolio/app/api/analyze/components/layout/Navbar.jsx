"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="nav">
            <div className="nav-logo">
                <span className="dot" />
                Portfolio Camaleón
            </div>

            <div className="nav-tabs">
                <Link
                    href="/"
                    className={`nav-tab ${pathname === "/" ? "active" : ""}`}
                >
                    Inicio
                </Link>
                <Link
                    href="/all"
                    className={`nav-tab ${pathname === "/all" ? "active" : ""}`}
                >
                    Todos los proyectos
                </Link>
            </div>
        </nav>
    );
}