import React from "react";
import logo from '../../assets/greennest-logo.png'
import { FaPinterest, FaFacebook } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="bg-base-300 text-white px-2 md:px-5 py-3 md:py-7">
      <footer className="max-w-[1440px] mx-auto footer flex flex-col md:flex-row items-center justify-between pb-5 md:pb-9 border-b border-[#E5E7EB]">
        <aside className="w-40 md:w-50">
          <img src={logo} alt="logo" className=""/>
        </aside>
        <nav className="flex flex-col items-center">
          <h6 className="font-bold">Quick Link</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover"> Privacy Policy</a>
        </nav>
        <nav className="flex flex-col items-center md:items-end">
          <h6 className="font-bold">Social</h6>
          <div className="grid grid-flow-col gap-4">
            <FaFacebook className="text-primary btn rounded-full px-0" size={'25'}/>
            <FaSquareInstagram className="text-primary btn rounded-full p-0" size={'25'}/>
            <FaPinterest className="text-primary btn rounded-full px-0" size={'25'}/>
          </div>
        </nav>
      </footer>
      <div className="flex items-center justify-center text-sm pt-5 md:pt-9 text-gray-300">
        © 2025 GreenNest. All rights reserved
      </div>
    </div>
  );
};

export default Footer;
