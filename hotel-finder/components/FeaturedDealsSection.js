"use client";
import React, { useState, useEffect } from 'react';

const FeaturedDealsSection = ({ searchTerm }) => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      const res = await fetch('/api/hotels');
      const data = await res.json();
      setHotels(data);
    };

    fetchHotels();
  }, []);

  const filteredHotels = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="mb-12 md:mb-16">
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">Exclusive Deals for You</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredHotels.map((hotel) => (
          <div key={hotel.id} className="flex flex-col overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-shadow hover:shadow-lg">
            <div className="aspect-video w-full bg-cover bg-center" style={{backgroundImage: `url("${hotel.image}")`}}></div>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="text-base font-medium text-slate-800 dark:text-slate-100">{hotel.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">From ${hotel.price}/night</p>
              </div>
              <button className="mt-4 w-full rounded-lg bg-primary/10 dark:bg-primary/20 h-10 px-4 text-sm font-bold text-primary dark:text-primary hover:bg-primary/20 dark:hover:bg-primary/30">
                View Deal
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedDealsSection;
