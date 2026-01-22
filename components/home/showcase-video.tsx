"use client";

import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";

export default function ShowcaseVideo() {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section className="w-full max-w-[1384px] mx-auto px-4 md:px-0 py-16">
            <div className="h-96 md:h-[580px] relative rounded-2xl md:rounded-4xl overflow-hidden group cursor-pointer">
                <video
                    ref={videoRef}
                    src="/showroom.mp4"
                    loop
                    playsInline
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto object-cover"
                />
                <div className={`absolute inset-0 bg-black/30 transition-opacity ${isPlaying ? "opacity-0" : "opacity-100"}`} />
                <div className={`absolute inset-0 flex flex-col items-center justify-center text-white z-10 transition-opacity ${isPlaying ? "opacity-0" : "opacity-100"}`}>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-3 text-center">The Atelier</h2>
                    <p className="text-xs md:text-sm tracking-widest font-medium uppercase">Portugal</p>
                </div>
                <button
                    onClick={togglePlay}
                    className={`absolute top-0 right-0 size-20 md:size-24 bg-secondary rounded-bl-2xl md:rounded-bl-4xl flex items-center justify-center z-20 transition-all duration-300 ${isPlaying ? "opacity-100" : "opacity-0 -translate-y-4 translate-x-4 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"}`}
                    aria-label={isPlaying ? "Pause Video" : "Play Video"}
                >
                    {isPlaying ? (
                        <Pause className="size-6 md:size-8 text-white" strokeWidth={2} />
                    ) : (
                        <Play className="size-6 md:size-8 text-white fill-white" strokeWidth={0} />
                    )}
                </button>
            </div>
        </section>
    );
}
