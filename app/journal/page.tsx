"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Clock, Heart, Share2 } from "lucide-react";

const articles = [
    {
        id: "designing-for-longevity",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
        category: "Design Philosophy",
        title: "Designing for Longevity",
        description: "How we approach sustainability through materials, timeless silhouettes, and ethical production methods. We believe that true sustainability starts with creating garments that last both physically and aesthetically.",
        readTime: "5 min read",
        date: "June 15, 2026",
    },
    {
        id: "inside-the-atelier",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        category: "Behind The Scenes",
        title: "Inside the Atelier",
        description: "A look behind the scenes at our design process, from initial sketch to final stitch. Our tailors work with centuries-old techniques to construct modern garments that hold their shape for a decade.",
        readTime: "7 min read",
        date: "June 08, 2026",
    },
    {
        id: "the-art-of-slow-fashion",
        image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=800&q=80",
        category: "Wardrobe Curation",
        title: "The Art of Slow Fashion",
        description: "A reflection on curating a thoughtful wardrobe. Discovering the balance between utility, craftsmanship, and minimal design, and how owning fewer, better pieces can transform your relationship with apparel.",
        readTime: "4 min read",
        date: "May 29, 2026",
    },
];

export default function JournalPage() {
    return (
        <main className="w-full max-w-[1384px] mx-auto px-4 md:px-0 pt-32 pb-16">
            <Link href="/" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-8 transition-colors">
                <ArrowLeft className="size-4" /> Back to Home
            </Link>

            <div className="flex flex-col gap-4 mb-16 max-w-2xl">
                <div className="flex items-center gap-2.5 text-text-accent">
                    <BookOpen className="size-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Editorial Journal</span>
                </div>
                <h1 className="font-bold text-4xl lg:text-6xl text-text-primary tracking-tight">Stories & Ideas</h1>
                <p className="text-text-secondary text-lg leading-relaxed">
                    A space dedicated to design philosophy, slow fashion, sustainable materials, and behind-the-scenes glimpses into our atelier.
                </p>
            </div>

            {/* Featured Article - Big Banner */}
            <div className="relative rounded-4xl overflow-hidden bg-accent h-[450px] md:h-[550px] mb-16 group cursor-pointer">
                <Image
                    src={articles[0].image}
                    alt={articles[0].title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white max-w-3xl flex flex-col gap-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#ffcb05]">{articles[0].category}</span>
                    <h2 className="font-bold text-3xl md:text-5xl leading-tight">{articles[0].title}</h2>
                    <p className="text-sm md:text-base text-neutral-200 line-clamp-2 md:line-clamp-none leading-relaxed mt-2">{articles[0].description}</p>
                    <div className="flex items-center gap-4 text-xs font-medium mt-4 text-neutral-300">
                        <span className="flex items-center gap-1.5"><Clock className="size-3.5" /> {articles[0].readTime}</span>
                        <span>•</span>
                        <span>{articles[0].date}</span>
                    </div>
                </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                {articles.slice(1).map((article) => (
                    <article key={article.id} className="flex flex-col gap-5 group cursor-pointer">
                        <div className="bg-neutral-100 relative rounded-3xl overflow-hidden aspect-video md:h-72">
                            <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-4 right-4 flex gap-2">
                                <button className="size-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-text-primary hover:bg-white transition-colors" aria-label="Share">
                                    <Share2 className="size-4" />
                                </button>
                                <button className="size-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-text-primary hover:bg-white hover:text-red-500 transition-colors" aria-label="Like">
                                    <Heart className="size-4" />
                                </button>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between text-xs font-bold text-text-accent uppercase tracking-widest">
                                <span>{article.category}</span>
                                <span className="flex items-center gap-1"><Clock className="size-3" /> {article.readTime}</span>
                            </div>
                            <h3 className="font-bold text-2xl text-text-primary group-hover:text-neutral-700 transition-colors">{article.title}</h3>
                            <p className="text-sm md:text-base text-text-secondary leading-relaxed line-clamp-3">{article.description}</p>
                            <span className="text-xs font-bold text-text-primary border-b border-black w-fit mt-2 pb-0.5 group-hover:border-neutral-500 transition-colors">Read Article</span>
                        </div>
                    </article>
                ))}
            </div>

            {/* Newsletter Subscription Panel */}
            <div className="mt-24 bg-primary rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-md flex flex-col gap-3">
                    <h2 className="font-bold text-3xl text-neutral-900 tracking-tight">Stay Inspired</h2>
                    <p className="text-neutral-700 text-sm md:text-base leading-relaxed">
                        Subscribe to our newsletter to receive design essays, preview collections, and stories directly to your inbox.
                    </p>
                </div>
                <form className="w-full md:w-96 flex flex-col sm:flex-row gap-3">
                    <input
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="flex-1 bg-white px-5 py-4 rounded-2xl font-medium text-sm border-0 focus:ring-2 focus:ring-black outline-none placeholder:text-neutral-400"
                    />
                    <button type="submit" className="bg-secondary text-white font-bold text-sm px-8 py-4 rounded-2xl hover:bg-neutral-800 transition-colors whitespace-nowrap">
                        Subscribe
                    </button>
                </form>
            </div>
        </main>
    );
}
