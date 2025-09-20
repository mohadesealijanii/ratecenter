import React from 'react'
import { DotLoader, PulseLoader } from 'react-spinners'

function ButtonLoader() {
  return (
    <div className='flex justify-center items-center mx-auto'>
      <PulseLoader size={10} color="white" speedMultiplier={0.5}/>
    </div>
  );
}

export default ButtonLoader