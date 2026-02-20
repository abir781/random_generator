'use client';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setrandom } from './redux_kit/Feature';


const Randomgenerator = () => {
    const dispath=useDispatch();

    const [rgbval,setrgbval]=useState("rgb(255, 255, 255)")
    let numgen;

     const randomnums = useSelector((state)=> state.randomx.valueofrandom);

    const randomgen =()=>{

        numgen=Math.floor(Math.random() * 500) + 1;;
        dispath(setrandom(numgen));
        


    }

      const randomcol =()=>{

        console.log("jfjdf")

      const r = Math.floor(Math.random() * 256);
const g = Math.floor(Math.random() * 256);
const b = Math.floor(Math.random() * 256);

const randomRGB = `rgb(${r}, ${g}, ${b})`;
setrgbval(randomRGB);
        

        
    }
    return (
       <div
  style={{ backgroundColor: rgbval }}
  className="flex justify-center items-center min-h-screen border-2 border-black"
>

             <div className='flex gap-2'>
                <p className='text-center mb-10 text-amber-300 text-2xl font-extrabold'>{randomnums}</p>

                 <button className='px-3 py-4 bg-amber-800 text-white font-extrabold rounded-lg' onClick={randomgen}>make random fun</button>

                 <button className='px-3 py-4 bg-amber-800 text-white font-extrabold rounded-lg' onClick={randomcol}>make random color</button>

             </div>

           
            
        </div>
    );
};

export default Randomgenerator;