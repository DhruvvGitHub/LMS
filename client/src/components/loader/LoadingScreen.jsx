import React from 'react'
import { PuffLoader } from 'react-spinners'

const LoadingScreen = () => {
  return (
    <div className='w-full h-screen flex flex-col items-center justify-center'>
        <PuffLoader />
        <h2>Loading</h2>
    </div>
  )
}

export default LoadingScreen