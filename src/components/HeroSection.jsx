import React from 'react';

const HeroSection = ({text="Developers", handleChange}) => {
    return (
        <div className='bg-red-600 h-[calc(100vh-64px)] flex w-full bg-[url("https://plus.unsplash.com/premium_photo-1678903964473-1271ecfb0288?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=700")] bg-no-repeat bg-cover items-center justify-center'>
            <h1 className='text-5xl text-center font-bold text-white'>Welcome {text}</h1>
            <button onClick={handleChange} className='p-5 bg-green-400'>Click me</button>
        </div>
    );
};

export default HeroSection;