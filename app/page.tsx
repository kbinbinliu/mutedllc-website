import { Approach } from "@/components/Approach";
import { BusinessModel } from "@/components/BusinessModel";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductCategories } from "@/components/ProductCategories";
import { ProductPortfolio } from "@/components/ProductPortfolio";
import { Studio } from "@/components/Studio";
import { WhyMuted } from "@/components/WhyMuted";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Studio />
        <ProductCategories />
        <ProductPortfolio />
        <Approach />
        <WhyMuted />
        <BusinessModel />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
