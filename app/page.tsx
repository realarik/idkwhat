"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
    { src: "/images/winks.jpg", caption: "H-h-hiii beautiful..." },
    { src: "/images/shy1.jpg", caption: "Uhm...I'm nervous to tell you something" },
    { src: "/images/shy.jpg", caption: "HELP I'M SO SHYYYY" },
    { src: "/images/shyy.jpg", caption: "okay okay let me try..." },
    { src: "/images/pretty.jpg", caption: "Just want to say you look so pretty today ✨" },
    { src: "/images/flower2.jpg", caption: "I got something for you! TADAAAAA, this is flowers for you" },
    { src: "/images/flowerforyou.jpg", caption: "Here take it more flowers, baby🌸" },
    { src: "/images/pwease.jpg", caption: "IT'S ALL FOR YOUUUUU 💕" },
    { src: "/images/pls.jpg", caption: "Please accept it, yeah? 🥺" },
    { src: "/images/yeay.jpg", caption: "YEEEAAAYYYY YOU ACCEPTED IT!! 🎉" },
    { src: "/images/marryme.jpg", caption: "Okay, since you accepted it. We're official now 💍" },
    { src: "/images/putiton.jpg", caption: "Let's go baby girl~~ (I'm serious, put it on)" },
    { src: "/images/kiss.jpg", caption: "This is us! if we're not far from each other 💋" },
    { src: "/images/lick.jpg", caption: "hehehehehe~ I'm gonna lick you all over 👅" },
    { src: "/images/gae.jpg", caption: "CONGRATS YOU ARE SOOO GAEEEE" },
    { src: "/images/seeyatonight.jpg", caption: "mwuehehehehe" },
    { src: "/images/hvgday.jpg", caption: "Happy Valentine's Day!!!" },
    { src: "/images/awmaloe.jpg", caption: "Can we call? I want to hear your voice" },
];

const hearts = ["💕", "💗", "💖", "💘", "❤️", "🩷", "🤍", "💝"];

export default function Home() {
    const [index, setIndex] = useState(0);
    const total = slides.length;

    const goNext = useCallback(() => {
        setIndex((prev) => (prev + 1) % total);
    }, [total]);

    const goBack = useCallback(() => {
        setIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    // Keyboard support
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goBack();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [goNext, goBack]);

    return (
        <main className="relative h-dvh flex items-center justify-center px-3 py-3 sm:px-4 sm:py-4 overflow-hidden">
            {/* Floating hearts background */}
            {hearts.map((heart, i) => (
                <span
                    key={i}
                    className="heart-particle"
                    style={{
                        left: `${8 + i * 12}%`,
                        animationDuration: `${6 + i * 2}s`,
                        animationDelay: `${i * 1.5}s`,
                        fontSize: `${1 + (i % 3) * 0.5}rem`,
                    }}
                >
                    {heart}
                </span>
            ))}

            {/* Main container - flex column to fill viewport */}
            <div className="relative z-10 w-full max-w-[480px] h-full flex flex-col">
                {/* Title */}
                <h1 className="text-center text-2xl sm:text-3xl font-bold text-rose-600 shrink-0 drop-shadow-sm">
                    For you
                </h1>
                <p className="text-center text-xs sm:text-sm text-rose-400 mb-2 sm:mb-3 shrink-0">
                    yes, it's for you.
                </p>

                {/* Card - takes remaining space */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl shadow-rose-200/40 p-3 sm:p-4 flex flex-col flex-1 min-h-0">
                    {/* Image container - fills available space, images never cropped */}
                    <div
                        key={index}
                        className="animate-fade-scale relative flex-1 min-h-0 rounded-xl sm:rounded-2xl overflow-hidden bg-pink-50"
                    >
                        <Image
                            src={slides[index].src}
                            alt={slides[index].caption}
                            fill
                            sizes="(max-width: 480px) 100vw, 480px"
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Caption */}
                    <p
                        key={`cap-${index}`}
                        className="animate-fade-scale text-center text-sm sm:text-base font-medium text-rose-500 mt-2 shrink-0"
                    >
                        {slides[index].caption}
                    </p>

                    {/* Progress */}
                    <p className="text-center text-[10px] sm:text-xs text-rose-300 mt-1 tracking-wide shrink-0">
                        {index + 1} / {total}
                    </p>

                    {/* Progress bar */}
                    <div className="mt-1 h-0.5 sm:h-1 w-full bg-pink-100 rounded-full overflow-hidden shrink-0">
                        <div
                            className="h-full bg-gradient-to-r from-rose-400 to-pink-400 rounded-full transition-all duration-300 ease-out"
                            style={{ width: `${((index + 1) / total) * 100}%` }}
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center justify-center gap-3 mt-2 sm:mt-3 shrink-0">
                        {index > 0 && (
                            <button
                                onClick={goBack}
                                className="px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full
                                 bg-pink-50 text-rose-400 border border-pink-200
                                 hover:bg-pink-100 hover:text-rose-500 hover:border-pink-300
                                 active:scale-95 transition-all duration-200"
                            >
                                ← Back
                            </button>
                        )}
                        {index < total - 1 && (
                            <button
                                onClick={goNext}
                                className="px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full
                                 bg-gradient-to-r from-rose-400 to-pink-400 text-white
                                 shadow-md shadow-rose-200/50
                                 hover:from-rose-500 hover:to-pink-500 hover:shadow-lg
                                 active:scale-95 transition-all duration-200"
                            >
                                Next →
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-[10px] sm:text-xs text-black/30 mt-1.5 shrink-0">
                    Feel Free to Use!
                    <br />
                    Made by Jung
                </p>
            </div>
        </main>
    );
}
