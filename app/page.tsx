import Categories from "@/components/Landing/Categories";
import FeaturedAds from "@/components/Landing/FeaturedAds";
import Footer from "@/components/Landing/Footer";
import Header from "@/components/Landing/Header";
import Hero from "@/components/Landing/Hero";
import HowItWorks from "@/components/Landing/HowItWorks";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedAds />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
