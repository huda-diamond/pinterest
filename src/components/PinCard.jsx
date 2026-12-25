import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShareAlt, FaEllipsisH } from 'react-icons/fa';

const PinCard = ({ pin }) => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(!saved);
  };

  const handleShare = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="break-inside-avoid mb-4 group relative">
      {/* Clickable image area */}
      <div
        className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
        onClick={() => navigate(`/pin/${pin.id}`)}
      >
        <img src={pin.image} alt={pin.title} className="w-full h-auto object-cover" />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 pointer-events-none">
          <div className="flex justify-between items-start pointer-events-auto">
            <span className="text-white text-xs font-bold bg-black/40 px-2 py-1 rounded-full truncate max-w-[100px]">
              {pin.category}
            </span>
            <button
              onClick={handleSave}
              className={`px-4 py-2 rounded-full font-bold text-sm transition-colors shadow ${
                saved ? 'bg-black text-white' : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>

          <div className="flex justify-end pointer-events-auto">
            <button
              onClick={handleShare}
              className="bg-white/90 p-2 rounded-full text-black hover:bg-white transition-colors"
            >
              <FaShareAlt className="text-sm" />
            </button>
          </div>
        </div>
      </div>

      {/* Below card info */}
      <div className="mt-2 flex items-center justify-between px-1">
        <p
          className="text-sm font-bold truncate cursor-pointer hover:underline"
          onClick={() => navigate(`/pin/${pin.id}`)}
        >
          {pin.title}
        </p>
        <FaEllipsisH className="text-gray-400 text-xs hidden group-hover:block cursor-pointer" />
      </div>
      <div className="flex items-center space-x-1 mt-1 px-1">
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold uppercase">
          {pin.user[0]}
        </div>
        <p className="text-xs text-gray-500 hover:underline cursor-pointer">{pin.user}</p>
      </div>
    </div>
  );
};

export default PinCard;
