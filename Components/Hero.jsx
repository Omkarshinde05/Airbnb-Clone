import React from 'react';

const HeroSection = () => {
  // Placeholder for the 3D-style character image
  const CharacterImage = () => (
    <div className="w-[300px] h-[300px] bg-gray-200 rounded-lg flex items-center justify-center text-center text-gray-500">
    <img src='https://i.pinimg.com/736x/61/85/46/61854647279aa9c3feb2b51bc0374332.jpg' alt='character'/>
          </div>
  );

  return (
    <section className="pt-24 min-h-screen flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        {/* Content - Left Side */}
        <div className="max-w-lg mb-10 md:mb-0">
          <h1 className="text-6xl font-extrabold leading-tight text-gray-900 mb-6">
            Refer a host, <br />
            earn a cash reward
          </h1>

          <div className="flex space-x-4 mb-4">
            {/* Get started Button (Pink) */}
            <button className="bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-pink-700 transition duration-300 shadow-lg">
              Get started
            </button>

            {/* View your referrals Button (White/Outline) */}
            <button className="border border-gray-900 text-gray-900 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition duration-300">
              View your referrals
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-4 max-w-sm">
            Rewards vary by listing location, type and size and are only available in eligible locations. <span className="underline cursor-pointer">Terms apply</span>.
          </p>
        </div>

        {/* Image - Right Side */}
        <div className="md:pr-16">
          <CharacterImage />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;