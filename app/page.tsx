import { BrowseByStyle } from "@/components/home/browse-by-style";
import Hero from "@/components/home/hero";
import { Product } from "@/components/home/product";

export default function Home() {
  return (
    <main>
      <Hero />
      <Product />
      <BrowseByStyle />
    </main>
  );
}
