import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { pins } from '../data/pins';
import { FaChevronLeft, FaHeart, FaShareAlt, FaEllipsisH } from 'react-icons/fa';

const PinDetails = () => {
  const { id } = useParams();
  const pin = pins.find((p) => p.id === parseInt(id));

  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!pin) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl font-bold text-gray-400">Pin not found</p>
        <Link to="/" className="mt-4 inline-block text-red-600 underline">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-black font-semibold mb-6">
        <FaChevronLeft /> Back
      </Link>

      <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row">
        {/* Image Side */}
        <div className="md:w-1/2 bg-gray-100 flex items-center justify-center">
          <img src={pin.image} alt={pin.title} className="w-full max-h-[80vh] object-cover" />
        </div>

        {/* Info Side */}
        <div className="md:w-1/2 p-8 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div className="flex space-x-3 text-xl text-gray-600">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <FaEllipsisH />
              </button>
              <button 
                onClick={() => alert("Share dialog opened!")}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <FaShareAlt />
              </button>
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full transition-colors ${isLiked ? 'text-red-500 bg-red-50' : 'hover:bg-red-50 hover:text-red-500'}`}
              >
                <FaHeart />
              </button>
            </div>
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={`px-6 py-3 rounded-full font-bold text-sm transition-colors shadow-lg ${isSaved ? 'bg-black text-white' : 'bg-red-600 text-white hover:bg-red-700'}`}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>

          <h1 className="text-3xl font-bold mb-3">{pin.title}</h1>
          <Link to={`/?q=${pin.category}`} className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold px-3 py-1 rounded-full mb-4 w-fit transition-colors">
            {pin.category}
          </Link>
          <p className="text-gray-500 mb-8 leading-relaxed">
            This is a stunning pin about {pin.category.toLowerCase()}. Discover the beauty, creativity, and inspiration behind every detail. Save it to your board and come back anytime.
          </p>

          {/* Author */}
          <div className="flex items-center gap-3 mt-auto border-t pt-6">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-red-500 rounded-full flex items-center justify-center font-bold text-white text-lg uppercase shadow">
              {pin.user[0]}
            </div>
            <div>
              <p className="font-bold text-sm">{pin.user}</p>
              <p className="text-gray-500 text-xs">1.2k followers</p>
            </div>
            <button 
              onClick={() => setIsFollowing(!isFollowing)}
              className={`ml-auto px-5 py-2 rounded-full font-semibold text-sm transition-colors ${isFollowing ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200 text-black'}`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PinDetails;
