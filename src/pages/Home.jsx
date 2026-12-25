import React from 'react';
import { useSearchParams } from 'react-router-dom';
import MasonryGrid from '../components/MasonryGrid';
import { pins } from '../data/pins';

const Home = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const filteredPins = query 
    ? pins.filter(pin => 
        pin.title.toLowerCase().includes(query) || 
        pin.category.toLowerCase().includes(query)
      )
    : pins;

  return (
    <div className="container mx-auto px-4">
      {query && (
        <h2 className="text-2xl font-bold mb-6 text-center">
          Search results for: "{query}"
        </h2>
      )}
      <MasonryGrid pinsData={filteredPins} />
    </div>
  );
};

export default Home;
