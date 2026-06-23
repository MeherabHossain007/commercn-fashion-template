// Shared product data
export interface Product {
    id: string;
    image: string;
    category: string;
    title: string;
    price: string;
    priceNum: number;
    originalPrice?: number;
    discount?: number;
    style: string;
    rating: number;
    reviews: number;
    description: string;
    colors: { name: string; value: string }[];
    sizes: string[];
    images: string[];
    details: {
        composition: string;
        origin: string;
        fit: string;
    };
    clothingType: string;
    texture: string;
    season: string;
}

export const products: Product[] = [
    {
        id: "technical-overshirt",
        image: "/assets/jacket.png",
        category: "Outerwear",
        title: "Technical Overshirt",
        price: "$185",
        priceNum: 185,
        originalPrice: 220,
        discount: 16,
        style: "Casual",
        rating: 4,
        reviews: 89,
        description: "A versatile overshirt crafted from technical fabric with water-resistant properties. Perfect for layering.",
        colors: [{ name: "Black", value: "#1a1a1a" }, { name: "Olive", value: "#4A5D23" }, { name: "Navy", value: "#1e3a5f" }],
        sizes: ["S", "M", "L", "XL"],
        images: ["/assets/jacket.png", "/assets/jacket.png", "/assets/jacket.png"],
        details: { composition: "65% Cotton, 35% Polyester", origin: "Portugal", fit: "Regular Fit" },
        clothingType: "Lightweight Jackets",
        texture: "Structured",
        season: "Autumn",
    },
    {
        id: "chic-formal-gown",
        image: "/assets/dress.png",
        category: "Luxury Fashion",
        title: "Chic Formal Gown",
        price: "$250",
        priceNum: 250,
        originalPrice: 320,
        discount: 22,
        style: "Formal",
        rating: 5,
        reviews: 156,
        description: "An elegant formal gown with a timeless silhouette. Crafted from flowing silk blend fabric.",
        colors: [{ name: "Blue", value: "#3d5a9f" }, { name: "Black", value: "#1a1a1a" }, { name: "Burgundy", value: "#722F37" }],
        sizes: ["XS", "S", "M", "L"],
        images: ["/assets/dress.png", "/assets/dress.png", "/assets/dress.png"],
        details: { composition: "70% Silk, 30% Polyester", origin: "Italy", fit: "Fitted, Floor Length" },
        clothingType: "Casual Shirts",
        texture: "Fluid",
        season: "Eternal",
    },
    {
        id: "heavyweight-cotton-tee",
        image: "/assets/tee.png",
        category: "Essentials",
        title: "Heavyweight Cotton Tee",
        price: "$45",
        priceNum: 45,
        style: "Casual",
        rating: 5,
        reviews: 128,
        description: "Premium heavyweight cotton tee with a relaxed fit. Garment-dyed for a lived-in feel.",
        colors: [{ name: "Green", value: "#4A7C59" }, { name: "Gray", value: "#6B7280" }, { name: "Brown", value: "#B45309" }],
        sizes: ["XS", "S", "M", "L", "XL"],
        images: ["/assets/tee.png", "/assets/tee.png", "/assets/tee.png", "/assets/tee.png"],
        details: { composition: "100% Organic Cotton", origin: "Okayama, Japan", fit: "Relaxed, Dropped Shoulder" },
        clothingType: "Casual Shirts",
        texture: "Soft",
        season: "Transitional",
    },
    {
        id: "urban-runner",
        image: "/assets/sneaker.png",
        category: "Footwear",
        title: "Urban Runner",
        price: "$130",
        priceNum: 130,
        style: "Gym",
        rating: 4,
        reviews: 203,
        description: "Lightweight running sneakers with responsive cushioning. Perfect for urban adventures.",
        colors: [{ name: "White", value: "#ffffff" }, { name: "Black", value: "#1a1a1a" }, { name: "Gray", value: "#9CA3AF" }],
        sizes: ["7", "8", "9", "10", "11", "12"],
        images: ["/assets/sneaker.png", "/assets/sneaker.png", "/assets/sneaker.png"],
        details: { composition: "Mesh Upper, Rubber Sole", origin: "Vietnam", fit: "True to Size" },
        clothingType: "Activewear",
        texture: "Rough",
        season: "Transitional",
    },
    {
        id: "sovereign-blazer",
        image: "/assets/blazer.png",
        category: "Formal",
        title: "Sovereign Blazer",
        price: "$220",
        priceNum: 220,
        originalPrice: 280,
        discount: 21,
        style: "Formal",
        rating: 5,
        reviews: 67,
        description: "Double-breasted blazer in premium wool blend. Structured shoulders and peak lapels.",
        colors: [{ name: "Navy", value: "#1e3a5f" }, { name: "Black", value: "#1a1a1a" }, { name: "Gray", value: "#4B5563" }],
        sizes: ["S", "M", "L", "XL"],
        images: ["/assets/blazer.png", "/assets/blazer.png", "/assets/blazer.png"],
        details: { composition: "80% Wool, 20% Polyester", origin: "Italy", fit: "Tailored Fit" },
        clothingType: "Lightweight Jackets",
        texture: "Structured",
        season: "Winter",
    },
    {
        id: "cigarette-pant",
        image: "/assets/pant.png",
        category: "Bottoms",
        title: "Cigarette Pant",
        price: "$120",
        priceNum: 120,
        style: "Formal",
        rating: 4,
        reviews: 94,
        description: "High-waisted cigarette pants with a slim, tapered leg. Perfect for office or evening wear.",
        colors: [{ name: "Black", value: "#1a1a1a" }, { name: "Navy", value: "#1e3a5f" }, { name: "Beige", value: "#D4C4A8" }],
        sizes: ["XS", "S", "M", "L"],
        images: ["/assets/pant.png", "/assets/pant.png", "/assets/pant.png"],
        details: { composition: "95% Cotton, 5% Elastane", origin: "Portugal", fit: "High Rise, Slim Fit" },
        clothingType: "Formal Pants",
        texture: "Smooth",
        season: "Transitional",
    },
    {
        id: "georgette-blouse",
        image: "/assets/blouse.png",
        category: "Tops",
        title: "Georgette Blouse",
        price: "$95",
        priceNum: 95,
        style: "Party",
        rating: 5,
        reviews: 112,
        description: "Flowing georgette blouse with delicate detailing. Lightweight and perfect for layering.",
        colors: [{ name: "White", value: "#ffffff" }, { name: "Blush", value: "#ffc0cb" }, { name: "Black", value: "#1a1a1a" }],
        sizes: ["XS", "S", "M", "L"],
        images: ["/assets/blouse.png", "/assets/blouse.png", "/assets/blouse.png"],
        details: { composition: "100% Polyester Georgette", origin: "India", fit: "Relaxed, Flowy" },
        clothingType: "Casual Shirts",
        texture: "Fluid",
        season: "Transitional",
    },
];

export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id);
}
