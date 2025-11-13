"use client";
import React from 'react';

const HeroSection = ({ searchTerm, setSearchTerm }) => {
  return (
    <section className="relative flex min-h-[520px] items-center justify-center bg-cover bg-center py-20" style={{backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcdQOaKzTtq-ft96Eicvn_hhxjMsTECqEPS6lwUqxOHdftpzChWvaDBhJXlTsmzKtFy1bIZmYZuXAsIza8XtI237IezCxI3BeT_EWArEOKvO11fOWjWnP4Qpl7tV0u5UTeVxd5L6lDOeIAO81PVlegA-uBVohQDM3WrXk_d14MVXmllkjTZpxkxXlgldd0jeiRTOgutuE3K0nERByURHLjQE5NSuGju_MEomb24xymx7e8jNNSPeqLXrB-LdUv-UE4L23v5WoWZLVi")'}}>
      <div className="container mx-auto flex flex-col items-center gap-8 px-4 text-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black leading-tight tracking-tighter text-white md:text-6xl">
            Find your next stay
          </h1>
          <p className="text-lg font-normal text-white/90 md:text-xl">
            Compare hotel deals across the world's top booking sites and save
          </p>
        </div>
        <div className="w-full max-w-5xl rounded-lg bg-white/10 p-2 backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-2 rounded-md bg-white dark:bg-slate-900 p-2 md:grid-cols-[2fr_1fr_1fr_auto]">
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-slate-400 dark:text-slate-500">search</span>
              <input
                className="h-14 w-full rounded-md border border-slate-200 dark:border-slate-700 bg-background-light dark:bg-background-dark pl-10 pr-4 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 focus:border-primary focus:ring-primary"
                placeholder="e.g. city, hotel, or landmark"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-slate-400 dark:text-slate-500">calendar_month</span>
              <input className="h-14 w-full rounded-md border border-slate-200 dark:border-slate-700 bg-background-light dark:bg-background-dark pl-10 pr-4 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 focus:border-primary focus:ring-primary" placeholder="Check-in - Check-out" type="text" />
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-slate-400 dark:text-slate-500">group</span>
              <input className="h-14 w-full rounded-md border border-slate-200 dark:border-slate-700 bg-background-light dark:bg-background-dark pl-10 pr-4 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 focus:border-primary focus:ring-primary" placeholder="2 adults, 0 children, 1 room" type="text" />
            </div>
            <button className="flex h-14 w-full items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white hover:bg-primary/90">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
