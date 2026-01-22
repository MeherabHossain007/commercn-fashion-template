import Blog from "@/components/home/blog";
import { BrowseByStyle } from "@/components/home/browse-by-style";
import Collection from "@/components/home/collection";
import Hero from "@/components/home/hero";
import Product from "@/components/home/product";
import ShowcaseVideo from "@/components/home/showcase-video";
import Standard from "@/components/home/standard";
import Testimonials from "@/components/home/testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <Product />
      <BrowseByStyle />
      <Collection />
      <Testimonials />
      <Standard />
      <ShowcaseVideo />
      <Blog />
    </main>
  );
}
