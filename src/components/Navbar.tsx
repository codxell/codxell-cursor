'use client'
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full h-20 px-8 md:px-16 flex items-center justify-between bg-zinc-900/80 backdrop-blur-md border-b border-white/5 z-40">
            {/* Logo Area */}
            <div
                data-hover
                className="text-2xl font-bold text-white tracking-tighter cursor-pointer select-none"
            >
                CODXELL
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
                {["Features", "Showcase", "Docs", "Blog"].map((item) => (
                    <Link
                        key={item}
                        href="#"
                        data-hover
                        data-cursor="pointer"
                        className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-[0.1vmin] px-[1vmin]"
                    >
                        {item}
                    </Link>
                ))}
            </div>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
                <div
                    data-hover
                    data-cursor="pointer"
                    className="hidden md:block px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-zinc-200 transition-colors"
                    onClick={() => {
                        window.open("https://www.youtube.com/@codxell", "_blank");
                    }}
                >
                    Get Start
                </div>

                {/* Mobile Menu Icon Placeholder */}
                <button
                    data-hover
                    className="md:hidden text-white p-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
            </div>
        </nav>
    );
}