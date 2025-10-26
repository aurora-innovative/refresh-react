import React from 'react';

const Navbar = () => {
    return (
        <div className='h-16 bg-gray-200 px-5 flex items-center justify-between'>
            <h1 className='text-2xl font-bold'>LOGO</h1>
            <div className='flex items-center gap-5'>
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Products</a>
            </div>
        </div>
    );
};

export default Navbar;