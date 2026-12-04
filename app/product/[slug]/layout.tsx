import Footer from "@/components/Landing/Footer";
import Header from "@/components/Landing/Header";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
