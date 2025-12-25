
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Logo = () => {
    return (
     <Link href={'/'}>
        <div className='flex items-center gap-1'>
            <Image alt="hero-kidz" src="/favicon.ico" width={50} height={40}></Image>
            <h3 className='font-semibold text-xl'>Hero <span className='text-primary'>Kidz</span></h3>
        </div>
     </Link>
    );
};

export default Logo;