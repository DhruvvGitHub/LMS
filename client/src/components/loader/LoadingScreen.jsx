import React from 'react';
import { PuffLoader } from 'react-spinners';

const LoadingScreen = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center dark:bg-black">
      <PuffLoader color="#000000" size={60} className="dark:hidden" />
      <PuffLoader color="#ffffff" size={60} className="hidden dark:block" />
      <h2 className="mt-4 text-lg dark:text-white">Loading</h2>
    </div>
  );
};

export default LoadingScreen;
