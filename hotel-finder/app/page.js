"use client";
import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import FeaturedDealsSection from "@/components/FeaturedDealsSection";
import PopularDestinationsSection from "@/components/PopularDestinationsSection";
import ComparisonToolSection from "@/components/ComparisonToolSection";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="flex-grow">
      <HeroSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <FeaturedDealsSection searchTerm={searchTerm} />
        <PopularDestinationsSection />
        <ComparisonToolSection searchTerm={searchTerm} />
      </div>
    </main>
  );
}
