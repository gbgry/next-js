import HomeCategoryGrid from "@/components/categories/CategoryGrid";
import HeroSection from "@/components/hero/Hero";
import HomeProductList from "@/components/products/HomeProductList";
import Header from "@/header/Header";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HomeCategoryGrid />
      <HomeProductList />
    </>
  );
}
