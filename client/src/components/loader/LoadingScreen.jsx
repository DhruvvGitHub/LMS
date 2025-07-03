import React from 'react';
import { PuffLoader } from 'react-spinners';

const LoadingScreen = () => {
  const [isDark, setIsDark] = React.useState(false);
  React.useEffect(() => {
    setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center dark:bg-black bg-white">
      <PuffLoader color={isDark ? "#ffffff" : "#000000"} size={60} />
      <h2 className="mt-4 text-lg dark:text-white text-black">Loading</h2>
    </div>
  );
};

export default LoadingScreen;
