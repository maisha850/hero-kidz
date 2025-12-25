import { myFont } from '@/app/layout';
import Image from 'next/image';
import React from 'react';

const Banner = () => {
    return (
        <div className='flex bg-orange-500 justify-between items-center px-5'>
            <div className=' space-y-4 '>
                <h3 className={`text-5xl font-bold  text-white leading-15`}>Ensure your kids happiness with <span className='text-yellow-200'> magical kids products</span></h3>
                <p className='text-yellow-100'>Save your money by getting 15% up to discount</p>
                <button className='btn '>Explore Now</button>
            </div>
            <div className=''>
                <Image src={'/assets/hero.png'} alt='kids-product' width={500} height={400}></Image>
            </div>
            
        </div>
    );
};

export default Banner;