"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const ComparisonToolSection = ({ searchTerm }) => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      const res = await fetch('/api/hotels');
      const data = await res.json();
      setHotels(data);
    };

    fetchHotels();
  }, []);

  const getBestDeal = (deals) => {
    return deals.reduce((best, deal) => (deal.price < best.price ? deal : best), deals[0]);
  };

  const filteredHotels = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section>
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">Compare Prices on Top Hotels</h2>
      <div className="mt-6 flex flex-col gap-4">
        {filteredHotels.map((hotel) => {
          const bestDeal = getBestDeal(hotel.deals);
          return (
            <div key={hotel.id} className="grid grid-cols-1 items-center gap-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm md:grid-cols-2 lg:grid-cols-[1fr_2fr]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Image
                  alt={hotel.name}
                  className="h-32 w-full rounded-md object-cover sm:w-40"
                  src={hotel.image}
                  width={160}
                  height={128}
                />
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{hotel.name}</h3>
                  <div className="mt-2 flex items-center gap-3 text-slate-500 dark:text-slate-400">
                    {hotel.amenities.map((amenity) => (
                      <span key={amenity} className="material-symbols-outlined text-sm">{amenity}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {hotel.deals.map((deal) => (
                  <div
                    key={deal.site}
                    className={`flex items-center justify-between rounded-md border p-3 ${
                      deal.site === bestDeal.site
                        ? 'border-primary/50 bg-primary/10 dark:border-primary/70 dark:bg-primary/20'
                        : 'border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark'
                    }`}
                  >
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{deal.site}</span>
                    <span className={`text-lg font-bold ${
                      deal.site === bestDeal.site ? 'text-primary' : 'text-slate-900 dark:text-slate-50'
                    }`}>${deal.price}</span>
                  </div>
                ))}
                <button className="flex h-12 items-center justify-center rounded-lg bg-primary px-4 text-base font-bold text-white hover:bg-primary/90">View Deal</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ComparisonToolSection;
