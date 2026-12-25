import React from 'react';

export const categories = ["All", "Nature", "Design", "Photography", "Food", "Vintage", "Art", "Architecture", "Tech"];

const CategoryFilter = ({ selectedCategory = "All", onSelectCategory }) => {
  return (
    <div className="flex overflow-x-auto space-x-4 pb-4 no-scrollbar scroll-smooth">
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat;
        return (
          <button 
            key={cat} 
            onClick={() => onSelectCategory && onSelectCategory(cat)}
            className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${isSelected ? 'bg-black text-white' : 'bg-gray-100 text-black hover:bg-gray-200 cursor-pointer shadow-sm hover:shadow-md active:scale-95'}`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
