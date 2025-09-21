import React from "react";
import bannerImg from '../assets/BannerImage.jpg';

const Banner = () => {
  return (
    <section className="relative w-full h-[350px] md:h-[400px] lg:h-[450px]">
      {/* Background Image */}
      <img
        src={bannerImg}
        alt="Recipe Banner"
        className="w-full h-full object-cover"
      />

      {/* Black gradient overlay from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

      {/* Text + Button at bottom */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center px-4">
        <h1 className="text-2xl md:text-4xl font-extrabold leading-tight mb-3 text-white">
          Manage Your Recipes <br />
          <span className="text-orange-400">Smarter & Faster</span>
        </h1>

        <p className="text-sm md:text-lg text-gray-200 mb-4 max-w-xl mx-auto">
          Create, organize, and explore your favorite recipes all in one place.
        </p>

        <button
          className="px-6 py-3 rounded-full bg-orange-500 text-white font-semibold 
                     shadow-lg hover:bg-orange-600 hover:scale-105 
                     transition-all duration-300 active:scale-95"
        >
          Explore Recipes
        </button>
      </div>
    </section>
  );
};


export default Banner;
