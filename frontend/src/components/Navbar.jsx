import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            LOGO
 </span>
   <div className="hidden md:flex space-x-8">
   <ul className="flex space-x-6 text-gray-700 dark:text-gray-300 font-medium">
   <li className="hover:text-indigo-500 cursor-pointer">Home</li>
    <li className="hover:text-indigo-500 cursor-pointer">About</li>
    <li className="hover:text-indigo-500 cursor-pointer">Resources</li>
    <li className="hover:text-indigo-500 cursor-pointer">Contacts</li>
         </ul>
          </div>
        <div className="hidden md:block">
            <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 cursor-pointer">
              Get Started
            </span>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-300 focus:outline-none"
            >
 {isOpen ? (
                <span className="text-2xl">X</span> 
              ) : (
                <span className="text-2xl">|||</span>
              )}
            </button>
     </div>
     </div>
    </div>
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3">
          <ul className="flex flex-col space-y-2 text-gray-700 dark:text-gray-300 font-medium">
    <li className="hover:text-indigo-500 cursor-pointer">Home</li>
    <li className="hover:text-indigo-500 cursor-pointer">About</li>
    <li className="hover:text-indigo-500 cursor-pointer">Resources</li>
    <li className="hover:text-indigo-500 cursor-pointer">Contacts</li>
          </ul>
   <span className="block w-full text-center px-4 py-2 bg-indigo-600
           text-white rounded-lg shadow hover:bg-indigo-700 cursor-pointer"> Get Started </span>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
