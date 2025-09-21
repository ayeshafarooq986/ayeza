import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to MusicWorld</h1>
      <p className="mb-6">Discover the latest tracks, albums, and artists!</p>
      <img
        src="/imag.jpeg"
        alt="Music Banner"
        className="mx-auto rounded-lg shadow-lg w-3/4 mb-6"
      />

      <h2 className="text-2xl font-semibold mb-4">Featured Album</h2>
      <img
        src="/img.jpeg"
        alt="Album Cover"
        className="mx-auto rounded-lg shadow-md w-1/2"
      />
    </div>
  );
};

export default HomePage;
