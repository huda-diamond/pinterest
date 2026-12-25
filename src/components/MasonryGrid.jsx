import React from 'react';
import { pins as defaultPins } from '../data/pins';
import PinCard from './PinCard';

const MasonryGrid = ({ pinsData }) => {
  const displayPins = pinsData || defaultPins;
  
  if (displayPins.length === 0) {
    return <div className="text-center py-10 text-gray-500 font-semibold">No pins found for this category.</div>;
  }

  return (
    <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 pt-4">
      {displayPins.map((pin) => (
        <PinCard key={pin.id} pin={pin} />
      ))}
    </div>
  );
};

export default MasonryGrid;
