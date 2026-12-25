import React, { useState } from 'react';
import CategoryFilter from '../components/CategoryFilter';
import MasonryGrid from '../components/MasonryGrid';
import { pins } from '../data/pins';

const Explore = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPins = selectedCategory === "All" 
    ? pins 
    : pins.filter(pin => pin.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-center mb-6">Explore</h1>
      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      <div className="mt-8">
        <MasonryGrid pinsData={filteredPins} />
      </div>
    </div>
  );
};

export default Explore;
