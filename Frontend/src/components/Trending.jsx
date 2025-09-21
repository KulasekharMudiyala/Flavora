import React from "react";

// Sample recipes data
const trendingRecipes = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    image: "https://www.allrecipes.com/thmb/Vg2cRidr2zcYhWGvPD8M18xM_WY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/11973-spaghetti-carbonara-ii-DDMFS-4x3-6edea51e421e4457ac0c3269f3be5157.jpg",
    ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan", "Pepper"],
    description: "A classic Italian pasta dish with creamy sauce and crispy pancetta.",
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE_jxW7GIhqQ5V_bI-IGjkGeFhIBjHOsPuUg&s",
    ingredients: ["Chicken", "Tomato", "Cream", "Spices", "Garlic"],
    description: "Tender chicken pieces in a rich and flavorful masala sauce.",
  },
  {
    id: 3,
    name: "Avocado Toast",
    image: "https://www.allrecipes.com/thmb/8NccFzsaq0_OZPDKmf7Yee-aG78=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AvocadoToastwithEggFranceC4x3-bb87e3bbf1944657b7db35f1383fabdb.jpg",
    ingredients: ["Bread", "Avocado", "Lemon", "Chili Flakes"],
    description: "Healthy and quick breakfast with smashed avocado on toasted bread.",
  },
  {
    id: 4,
    name: "Chocolate Brownies",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdBW4W-3x_osH5jYgOQR69xyqjhHjE2xH1Ag&s",
    ingredients: ["Chocolate", "Butter", "Sugar", "Flour", "Eggs"],
    description: "Rich and fudgy chocolate brownies with a crisp top layer.",
  },
  {
    id: 5,
    name: "Caesar Salad",
    image: "https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad.jpg",
    ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
    description: "Crisp romaine lettuce tossed with creamy Caesar dressing.",
  },
];

const Trending = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12 text-center tracking-tight">
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-rose-500">
            Top 5 Trending Recipes
          </span>
          <span className="block mt-2 h-1 w-24 mx-auto bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"></span>
        </h2>

        {/* Recipe Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {trendingRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group"
            >
              {/* Image with overlay effect */}
              <div className="relative overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Card Content */}
              <div className="p-6 relative transform transition-transform duration-500 group-hover:-translate-y-4 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight group-hover:text-amber-600 transition-colors duration-300">
                  {recipe.name}
                </h3>
                <p className="text-gray-700 text-sm mb-4 font-medium">
                  <span className="font-semibold text-gray-900">Ingredients: </span>
                  {recipe.ingredients.join(", ")}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {recipe.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;