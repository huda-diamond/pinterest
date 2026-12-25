import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaPinterest, FaSearch, FaBell, FaCommentDots, FaUserCircle, FaChevronDown } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  const isExplore = location.pathname === '/explore';

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?q=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/');
    }
  };

  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white fixed top-0 w-full z-50 shadow-sm">
      <div className="flex items-center space-x-2">
        <Link to="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <FaPinterest className="text-red-600 text-3xl" />
        </Link>
        <Link to="/" className={`px-4 py-2 rounded-full font-semibold hidden md:block transition-colors ${!isExplore ? 'bg-black text-white' : 'hover:bg-gray-100 text-black'}`}>
          Home
        </Link>
        <Link to="/explore" className={`px-4 py-2 rounded-full font-semibold hidden md:block transition-colors ${isExplore ? 'bg-black text-white' : 'hover:bg-gray-100 text-black'}`}>
          Explore
        </Link>
      </div>

      <div className="flex-1 max-w-4xl mx-4">
        <form onSubmit={handleSearch} className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400 group-focus-within:text-black transition-colors" />
          </div>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for amazing ideas..." 
            className="w-full bg-[#efefef] hover:bg-[#e2e2e2] focus:bg-white border-2 border-transparent focus:border-blue-400 py-3 pl-12 pr-4 rounded-full focus:outline-none transition-all placeholder:text-gray-500 font-medium"
          />
        </form>
      </div>

      <div className="flex items-center space-x-1 md:space-x-2">
        <div className="p-3 hover:bg-gray-100 rounded-full cursor-pointer relative group">
          <FaBell className="text-gray-500 text-xl group-hover:text-black" />
          <span className="absolute top-2 right-2 bg-red-600 w-2 h-2 rounded-full"></span>
        </div>
        <div className="p-3 hover:bg-gray-100 rounded-full cursor-pointer group">
          <FaCommentDots className="text-gray-500 text-xl group-hover:text-black" />
        </div>
        <Link to="/profile" className="p-2 hover:bg-gray-100 rounded-full group transition-colors">
          <FaUserCircle className="text-gray-500 text-2xl group-hover:text-black" />
        </Link>
        <div className="p-2 hover:bg-gray-100 rounded-full cursor-pointer hidden sm:block">
          <FaChevronDown className="text-gray-500 text-sm" />
        </div>
        <Link to="/login" className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-700 transition-colors sm:ml-2">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
