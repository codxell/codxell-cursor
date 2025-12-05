import Navbar from '@/components/Navbar';
import Image from 'next/image';

export default function DemoContent() {
    return (
        <div className="h-screen w-screen bg-zinc-800">

            <Navbar />

            <div className="gap-5 flex flex-col h-[calc(100vh-20vmin)] items-center justify-center">

                <div className="text-white text-center mb-8 space-y-2">
                    <h1 className="text-3xl font-bold">Codxell-Cursor Demo</h1>
                </div>

                <div className="flex gap-5 items-center">
                    <button data-hover className="py-[1vmin] px-[2vmin] bg-red-500 rounded-2xl text-white">
                        Button
                    </button>

                    <div
                        data-hover
                        data-cursor="pointer"
                        className="py-[2vmin] px-[8vmin] bg-blue-500 rounded-xl text-white"
                    >
                        pointer
                    </div>

                    <span data-hover className="text-white">Hover me</span>
                </div>

                <Image
                    src="https://res.cloudinary.com/dmyt6e2hd/image/upload/v1764782693/Screencast_From_2025-12-03_12-16-33_aosnuy.gif"
                    alt="codxell-cursor example"
                    data-hover
                    data-cursor="pointer"
                    className="mt-8 max-w-md rounded-lg shadow-2xl border border-white/10"
                    width={500}
                    height={500}
                    unoptimized
                />
            </div>

            <a
                href="https://www.youtube.com/@codxell"
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                data-cursor="pointer"
                className="fixed bottom-6 right-8 text-zinc-500 hover:text-white transition-colors text-sm font-medium tracking-widest uppercase opacity-50 hover:opacity-100"
            >
                by codxell
            </a>

        </div>
    )
}
