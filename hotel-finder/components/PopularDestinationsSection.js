"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const PopularDestinationsSection = () => {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    const fetchDestinations = async () => {
      const res = await fetch('/api/destinations');
      const data = await res.json();
      setDestinations(data);
    };

    fetchDestinations();
  }, []);

  return (
    <section className="mb-12 md:mb-16">
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">Explore Popular Destinations</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 md:gap-6">
        {destinations.map((destination) => (
          <a key={destination.id} className="group relative aspect-[4/5] overflow-hidden rounded-lg" href="#">
            <Image
              alt={destination.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              src={destination.image}
              layout="fill"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">{destination.name}</h3>
          </a>
        ))}
      </div>
    </section>
  );
};

export default PopularDestinationsSection;
