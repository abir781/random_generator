'use client';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setrandom } from './redux_kit/Feature';


const Randomgenerator = () => {
    const dispath=useDispatch();
    let numgen;

     const randomnums = useSelector((state)=> state.randomx.valueofrandom);

    const randomgen =()=>{

        numgen=Math.floor(Math.random() * 500) + 1;;
        dispath(setrandom(numgen));
        
    }
    return (
        <div className='flex justify-center items-center min-h-screen'> 

             <div>
                <p className='text-center mb-10 text-amber-300 text-2xl font-extrabold'>{randomnums}</p>

                 <button className='px-3 py-4 bg-amber-800 text-white font-extrabold rounded-lg' onClick={randomgen}>make random fun</button>

             </div>

           
            
        </div>
    );
};

export default Randomgenerator;