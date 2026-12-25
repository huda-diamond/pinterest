import React, { useState } from 'react';
import MasonryGrid from '../components/MasonryGrid';
import { FaLink, FaPencilAlt } from 'react-icons/fa';
import { pins } from '../data/pins';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('saved');

  // For demonstration, let's say "Created" are the first 3 pins, and "Saved" are pins 4-8.
  const createdPins = pins.slice(0, 3);
  const savedPins = pins.slice(3, 8);

  const displayPins = activeTab === 'created' ? createdPins : savedPins;

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center">
      {/* Avatar */}
      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-rose-400 to-red-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl mb-4">
        HA
      </div>

      {/* User Info */}
      <h1 className="text-3xl font-bold mb-1">Huda Ali</h1>
      <p className="text-gray-500 mb-1">@hudaali</p>
      <p className="text-gray-400 text-sm flex items-center gap-1 mb-6 hover:text-black cursor-pointer transition-colors">
        <FaLink className="text-xs" /> hudaali.design
      </p>

      {/* Stats */}
      <div className="flex gap-8 text-center mb-6">
        <div>
          <p className="font-bold text-lg">{createdPins.length}</p>
          <p className="text-gray-500 text-sm">Created</p>
        </div>
        <div>
          <p className="font-bold text-lg">{savedPins.length}</p>
          <p className="text-gray-500 text-sm">Saved</p>
        </div>
        <div>
          <p className="font-bold text-lg">1.2k</p>
          <p className="text-gray-500 text-sm">Followers</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-10">
        <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-full font-semibold text-sm transition-colors">
          <FaPencilAlt className="text-xs" /> Edit Profile
        </button>
        <button className="bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-full font-semibold text-sm transition-colors">
          Share
        </button>
      </div>

      {/* Tab Nav */}
      <div className="w-full max-w-4xl">
        <div className="flex justify-center gap-8 border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab('created')}
            className={`pb-3 font-semibold text-sm transition-colors ${activeTab === 'created' ? 'border-b-2 border-black text-black font-bold' : 'text-gray-400 hover:text-black'}`}
          >
            Created
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`pb-3 font-semibold text-sm transition-colors ${activeTab === 'saved' ? 'border-b-2 border-black text-black font-bold' : 'text-gray-400 hover:text-black'}`}
          >
            Saved
          </button>
        </div>

        {/* Render filtered grid */}
        {displayPins.length > 0 ? (
          <MasonryGrid pinsData={displayPins} />
        ) : (
          <div className="text-center py-20 text-gray-500 font-semibold">
            No pins found in this section.
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
