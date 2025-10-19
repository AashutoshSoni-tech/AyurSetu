import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10  mt-40 text-sm">
        {/* --------Left-side-------- */}
        <div>
          <img
            className="mb-5 mx-auto sm:mx-0 w-30"
            src={assets.newBG2}
            alt=""
          />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            AyurSetu connects people with trusted Ayurvedic doctors through a
            simple online platform. Blending tradition with technology, it
            promotes natural healing, wellness, and balance inspired by ancient
            Ayurvedic principles.
          </p>
        </div>
        {/* ---------Center---------- */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/* --------Right side----------- */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+91 98875 98077</li>
            <li>rahulsoni@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2024 @ AashutoshSoni.dev - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
