import Categories from "@/components/Landing/Categories";
import Footer from "@/components/Landing/Footer";
import Header from "@/components/Landing/Header";
import Hero from "@/components/Landing/Hero";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
      </main>
      <Footer />
    </>
  );
}
