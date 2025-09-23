import React from "react";
import { Link } from "react-router-dom";

// Categories data
const categories = [
  {
    name: "Meals",
    image: "https://media.hellofresh.com/f_auto,fl_lossy,q_auto,w_1200/hellofresh_s3/image/HF_Y23_M_W27_UK_03_3_low-6510a59e.jpg",
    description: "Hearty and wholesome dishes for satisfying main courses.",
    path: "/recipes/meals",
  },
  {
    name: "Curries",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRjOhY8Mb1tWXDF6G0l_S_fKhqi6nHsDXxaw&s",
    description: "Rich and flavorful curries packed with spices and aromas.",
    path: "/recipes/curries",
  },
  {
    name: "Snacks",
    image: "https://static.toiimg.com/photo/59217136.cms",
    description: "Quick and tasty bites for any time of the day.",
    path: "/recipes/snacks",
  },
  {
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    description: "Decadent sweets to indulge your sweet tooth.",
    path: "/recipes/desserts",
  },
];

const Categories = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-amber-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-rose-500">
              Discover Recipe Categories
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore a curated selection of recipes for every craving and occasion.
          </p>
          <span className="block mt-3 h-1 w-32 mx-auto bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"></span>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className="group relative block bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:-translate-y-3 hover:shadow-3xl"
            >
              {/* Image with Overlay */}
              <div className="relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                {/* Category Name Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-2xl font-bold text-white tracking-wide group-hover:text-amber-300 transition-colors duration-300">
                    {category.name}
                  </h3>
                </div>
              </div>
              {/* Card Content */}
              <div className="p-6 transform transition-transform duration-500 group-hover:-translate-y-2">
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {category.description}
                </p>
              </div>
              {/* Subtle Border Effect */}
              <div className="absolute inset-0 border-4 border-transparent group-hover:border-amber-300/30 rounded-3xl transition-all duration-500"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;