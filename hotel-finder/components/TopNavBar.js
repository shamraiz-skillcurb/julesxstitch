import React from 'react';
import Link from 'next/link';

const TopNavBar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link className="flex items-center gap-2" href="/">
            <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">HotelFinder</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary" href="#">Stays</Link>
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary" href="#">Flights</Link>
            <Link className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary" href="#">Car Rentals</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/signin">
            <button className="hidden sm:flex items-center justify-center rounded-lg h-10 px-4 bg-transparent text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-800">
              Sign In
            </button>
          </Link>
          <Link href="/register">
            <button className="flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90">
              Register
            </button>
          </Link>
          <a className="rounded-full size-10 bg-center bg-no-repeat aspect-square bg-cover" data-alt="User avatar image" href="#" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC13mZXWAkFaqfqYMb5118p5Qf5Kvr_uZn3_3r0zHieA4OPKVoZeWjsnbkLsBQdbhnWNAIhRf38z1Jk1908MznS_C0KBTYBfWALNmZx01Q0QyYFA7yuJo-TnaWmKPzafVD8d4X-FiXZw9UZwTbHqfQWDdUUbDfg9KvS3NNNRxL-aaHMxUjamkm7uUhSSh95E9CSApKUgzwVLL3JWaSVHFH4TJe9TsfK02udFIzZQytGotWaEEoDO2NDSZyJxHL6PWoFw-SeTeZLlejQC")'}}></a>
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;
