import React, { useState } from "react";

// Sample recipes data (20 items)
const allRecipes = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    image: "https://www.allrecipes.com/thmb/Vg2cRidr2zcYhWGvPD8M18xM_WY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/11973-spaghetti-carbonara-ii-DDMFS-4x3-6edea51e421e4457ac0c3269f3be5157.jpg",
    ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan", "Pepper"],
    description: "A classic Italian pasta dish with creamy sauce and crispy pancetta.",
    country: "Italy",
    category: "Meals",
    dietary: ["Non-Vegetarian"],
    rating: 4.5,
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE_jxW7GIhqQ5V_bI-IGjkGeFhIBjHOsPuUg&s",
    ingredients: ["Chicken", "Tomato", "Cream", "Spices", "Garlic"],
    description: "Tender chicken pieces in a rich and flavorful masala sauce.",
    country: "India",
    category: "Curries",
    dietary: ["Gluten-Free"],
    rating: 4.8,
  },
  {
    id: 3,
    name: "Avocado Toast",
    image: "https://www.allrecipes.com/thmb/8NccFzsaq0_OZPDKmf7Yee-aG78=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AvocadoToastwithEggFranceC4x3-bb87e3bbf1944657b7db35f1383fabdb.jpg",
    ingredients: ["Bread", "Avocado", "Lemon", "Chili Flakes"],
    description: "Healthy and quick breakfast with smashed avocado on toasted bread.",
    country: "USA",
    category: "Snacks",
    dietary: ["Vegan", "Vegetarian"],
    rating: 4.2,
  },
  {
    id: 4,
    name: "Chocolate Brownies",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdBW4W-3x_osH5jYgOQR69xyqjhHjE2xH1Ag&s",
    ingredients: ["Chocolate", "Butter", "Sugar", "Flour", "Eggs"],
    description: "Rich and fudgy chocolate brownies with a crisp top layer.",
    country: "USA",
    category: "Desserts",
    dietary: ["Vegetarian"],
    rating: 4.7,
  },
  {
    id: 5,
    name: "Caesar Salad",
    image: "https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad.jpg",
    ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
    description: "Crisp romaine lettuce tossed with creamy Caesar dressing.",
    country: "Mexico",
    category: "Meals",
    dietary: ["Vegetarian"],
    rating: 4.3,
  },
  {
    id: 6,
    name: "Butter Chicken",
    image: "https://images.unsplash.com/photo-1633933358116-a27b90288583?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Chicken", "Butter", "Tomato", "Cream", "Spices"],
    description: "Creamy and buttery chicken curry that's mildly spiced.",
    country: "India",
    category: "Curries",
    dietary: ["Gluten-Free"],
    rating: 4.9,
  },
  {
    id: 7,
    name: "Vegan Sushi Rolls",
    image: "https://images.unsplash.com/photo-1570545917594-1c0beeb5f5a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Rice", "Nori", "Avocado", "Cucumber", "Carrot"],
    description: "Fresh and healthy vegan sushi rolls with colorful veggies.",
    country: "Japan",
    category: "Snacks",
    dietary: ["Vegan", "Vegetarian", "Gluten-Free"],
    rating: 4.4,
  },
  {
    id: 8,
    name: "Tiramisu",
    image: "https://images.unsplash.com/photo-1571877227200-43c84a0f4027?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Ladyfingers", "Coffee", "Mascarpone", "Cocoa", "Eggs"],
    description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.",
    country: "Italy",
    category: "Desserts",
    dietary: ["Vegetarian"],
    rating: 4.6,
  },
  {
    id: 9,
    name: "Pad Thai",
    image: "https://images.unsplash.com/photo-1553627082-2e07aeac96e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Rice Noodles", "Shrimp", "Tofu", "Peanuts", "Bean Sprouts"],
    description: "Stir-fried rice noodles with tangy tamarind sauce and crunchy peanuts.",
    country: "Thailand",
    category: "Meals",
    dietary: ["Gluten-Free"],
    rating: 4.7,
  },
  {
    id: 10,
    name: "Falafel Wrap",
    image: "https://images.unsplash.com/photo-1612392061787-1d078fb6b033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Chickpeas", "Herbs", "Pita Bread", "Tahini", "Vegetables"],
    description: "Crispy falafel balls wrapped in pita with fresh veggies and tahini sauce.",
    country: "Middle East",
    category: "Snacks",
    dietary: ["Vegan", "Vegetarian"],
    rating: 4.5,
  },
  {
    id: 11,
    name: "Beef Tacos",
    image: "https://images.unsplash.com/photo-1613514787224-4a8f65c36889?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Beef", "Tortillas", "Salsa", "Cheese", "Lettuce"],
    description: "Spicy beef tacos with fresh salsa and melted cheese.",
    country: "Mexico",
    category: "Meals",
    dietary: ["Non-Vegetarian"],
    rating: 4.4,
  },
  {
    id: 12,
    name: "Mango Sticky Rice",
    image: "https://images.unsplash.com/photo-1601297183305-6df142704ea2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Sticky Rice", "Mango", "Coconut Milk", "Sugar"],
    description: "Sweet and creamy Thai dessert with ripe mangoes and sticky rice.",
    country: "Thailand",
    category: "Desserts",
    dietary: ["Vegan", "Vegetarian", "Gluten-Free"],
    rating: 4.8,
  },
  {
    id: 13,
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cd1f7b94a39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Dough", "Tomato Sauce", "Mozzarella", "Basil"],
    description: "Classic Italian pizza with fresh basil and mozzarella.",
    country: "Italy",
    category: "Meals",
    dietary: ["Vegetarian"],
    rating: 4.6,
  },
  {
    id: 14,
    name: "Chana Masala",
    image: "https://images.unsplash.com/photo-1584479835930-3bb92d03d8f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Chickpeas", "Tomato", "Spices", "Onion", "Garlic"],
    description: "Spicy and tangy Indian chickpea curry.",
    country: "India",
    category: "Curries",
    dietary: ["Vegan", "Vegetarian", "Gluten-Free"],
    rating: 4.5,
  },
  {
    id: 15,
    name: "Spring Rolls",
    image: "https://images.unsplash.com/photo-1590540179973-8f97f4b6e8e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Rice Paper", "Vegetables", "Noodles", "Soy Sauce"],
    description: "Crispy and fresh Vietnamese spring rolls with dipping sauce.",
    country: "Vietnam",
    category: "Snacks",
    dietary: ["Vegan", "Vegetarian"],
    rating: 4.3,
  },
  {
    id: 16,
    name: "Baklava",
    image: "https://images.unsplash.com/photo-1608221673646-7d8073e36077?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Phyllo Dough", "Nuts", "Honey", "Butter"],
    description: "Sweet and flaky pastry with layers of nuts and honey syrup.",
    country: "Turkey",
    category: "Desserts",
    dietary: ["Vegetarian"],
    rating: 4.7,
  },
  {
    id: 17,
    name: "Sushi Nigiri",
    image: "https://images.unsplash.com/photo-1579584425555-9b7c4f2e9d7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Rice", "Fish", "Soy Sauce", "Wasabi"],
    description: "Traditional Japanese nigiri with fresh fish over rice.",
    country: "Japan",
    category: "Meals",
    dietary: ["Non-Vegetarian", "Gluten-Free"],
    rating: 4.8,
  },
  {
    id: 18,
    name: "Hummus Plate",
    image: "https://images.unsplash.com/photo-1595773773989-02be5c66b4eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Chickpeas", "Tahini", "Olive Oil", "Garlic", "Lemon"],
    description: "Creamy hummus served with pita bread and fresh veggies.",
    country: "Middle East",
    category: "Snacks",
    dietary: ["Vegan", "Vegetarian", "Gluten-Free"],
    rating: 4.4,
  },
  {
    id: 19,
    name: "Pav Bhaji",
    image: "https://images.unsplash.com/photo-1606493600667-34c8c8f8a58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Potatoes", "Tomato", "Spices", "Butter", "Bread Rolls"],
    description: "Spicy mashed vegetable curry served with buttery rolls.",
    country: "India",
    category: "Meals",
    dietary: ["Vegetarian"],
    rating: 4.6,
  },
  {
    id: 20,
    name: "Crème Brûlée",
    image: "https://images.unsplash.com/photo-1582232486926-28f0d7d9a7f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
    ingredients: ["Cream", "Egg Yolks", "Sugar", "Vanilla"],
    description: "Silky custard with a caramelized sugar crust.",
    country: "France",
    category: "Desserts",
    dietary: ["Vegetarian", "Gluten-Free"],
    rating: 4.9,
  },
];

const AllRecipes = () => {
  const [filters, setFilters] = useState({
    ingredients: [],
    country: "",
    category: "",
    dietary: [],
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => {
      if (Array.isArray(prev[key])) {
        if (prev[key].includes(value)) {
          return { ...prev, [key]: prev[key].filter((item) => item !== value) };
        } else {
          return { ...prev, [key]: [...prev[key], value] };
        }
      } else {
        return { ...prev, [key]: value };
      }
    });
  };

  const filteredRecipes = allRecipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) || recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIngredients = filters.ingredients.length === 0 || filters.ingredients.every((ing) => recipe.ingredients.includes(ing));
    const matchesCountry = !filters.country || recipe.country === filters.country;
    const matchesCategory = !filters.category || recipe.category === filters.category;
    const matchesDietary = filters.dietary.length === 0 || filters.dietary.some((diet) => recipe.dietary.includes(diet));
    return matchesSearch && matchesIngredients && matchesCountry && matchesCategory && matchesDietary;
  });

  // Unique options for filters
  const uniqueIngredients = [...new Set(allRecipes.flatMap((r) => r.ingredients))];
  const uniqueCountries = [...new Set(allRecipes.map((r) => r.country))];
  const uniqueCategories = [...new Set(allRecipes.map((r) => r.category))];
  const uniqueDietary = [...new Set(allRecipes.flatMap((r) => r.dietary))];

  return (
    <section className="py-12 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-full mx-auto px-2 sm:px-4 lg:px-4 flex flex-col lg:flex-row gap-6">
        {/* Filter Panel (Left, Sticky, Collapsible on Mobile) */}
        <div className={`lg:w-1/5 bg-white rounded-2xl shadow-xl p-6 lg:sticky lg:top-20 transition-all duration-300 ${isFilterOpen ? "block" : "hidden lg:block"}`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Filters</h2>
            <button
              className="lg:hidden text-orange-500 hover:text-orange-600"
              onClick={() => setIsFilterOpen(false)}
              aria-label="Close filters"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="space-y-6">
            {/* Ingredients Multi-Select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ingredients</label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {uniqueIngredients.map((ing) => (
                  <label key={ing} className="flex items-center text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={filters.ingredients.includes(ing)}
                      onChange={() => handleFilterChange("ingredients", ing)}
                      className="h-4 w-4 text-orange-500 focus:ring-orange-300 rounded"
                    />
                    <span className="ml-2">{ing}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Country Select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
              <select
                value={filters.country}
                onChange={(e) => handleFilterChange("country", e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all duration-300"
              >
                <option value="">All Countries</option>
                {uniqueCountries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange("category", e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all duration-300"
              >
                <option value="">All Categories</option>
                {uniqueCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Dietary Multi-Select */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Preferences</label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {uniqueDietary.map((diet) => (
                  <label key={diet} className="flex items-center text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={filters.dietary.includes(diet)}
                      onChange={() => handleFilterChange("dietary", diet)}
                      className="h-4 w-4 text-orange-500 focus:ring-orange-300 rounded"
                    />
                    <span className="ml-2">{diet}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4">
          {/* Page Heading */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-orange-400">
                All Recipes
              </span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our extensive collection of recipes from around the world.
            </p>
            <span className="block mt-3 h-1 w-32 mx-auto bg-gradient-to-r from-orange-600 to-orange-400 rounded-full"></span>
          </div>

          {/* Search Bar and Filter Toggle */}
          <div className="mb-8 flex items-center gap-4">
            <input
              type="text"
              placeholder="Search recipes by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all duration-300 shadow-md"
              aria-label="Search recipes"
            />
            <button
              className="lg:hidden px-4 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-all duration-300"
              onClick={() => setIsFilterOpen(true)}
              aria-label="Toggle filters"
            >
              Filters
            </button>
          </div>

          {/* Recipes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredRecipes.length > 0 ? (
              filteredRecipes.map((recipe) => (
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
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight group-hover:text-orange-600 transition-colors duration-300">
                      {recipe.name}
                    </h3>
                    <p className="text-gray-700 text-sm mb-4 font-medium">
                      <span className="font-semibold text-gray-900">Ingredients: </span>
                      {recipe.ingredients.join(", ")}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-2">
                      {recipe.description}
                    </p>
                    <p className="text-gray-500 text-xs">
                      Country: {recipe.country} | Category: {recipe.category} | Dietary: {recipe.dietary.join(", ")}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-600 text-lg">No recipes match your filters.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AllRecipes;