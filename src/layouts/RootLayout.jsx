import React from 'react';
import Navbar from '../components/header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/footer/Footer';

const RootLayout = () => {
    return (
        <div className='max-w-[1600px] mx-auto bg-white'>
            <Navbar/>
            <Outlet/>
            <Footer/>
        </div>
    );
};

export default RootLayout;