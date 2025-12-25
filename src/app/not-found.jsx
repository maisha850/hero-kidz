import React from 'react';
import { MdOutlineError } from "react-icons/md";
const Error404 = () => {
    return (
        <div className='flex flex-col min-h-screen justify-center items-center gap-5'>
            <MdOutlineError className='text-gray-600' size={80}/>
            <h3 className='text-3xl text-primary'>404 <span className='text-gray-600'>| Page Not Found</span></h3>
        </div>
    );
};

export default Error404;