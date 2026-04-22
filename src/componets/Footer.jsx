import React from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../assets/rcb-logo.jpg";

function Footer() {
  return (
    <footer id="footer" className="bg-black text-white pt-12 pb-6">

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <img
            src={logo}
            alt="RCB"
            className="w-40 mb-4 "
          />
        </div>

        {/* Column 1 */}
        <div className="space-y-2 text-sm">
          <p className="hover:text-red-500 cursor-pointer">HOME</p>
          <p className="hover:text-red-500 cursor-pointer">FIXTURES</p>
          <p className="hover:text-red-500 cursor-pointer">TEAM</p>
          <p className="hover:text-red-500 cursor-pointer">PHOTOS</p>
          <p className="hover:text-red-500 cursor-pointer">CONDITIONS OF USE</p>
          <p className="hover:text-red-500 cursor-pointer">PRIVACY SETTINGS</p>
        </div>

        {/* Column 2 */}
        <div className="space-y-2 text-sm">
          <p className="hover:text-red-500 cursor-pointer">ABOUT US</p>
          <p className="hover:text-red-500 cursor-pointer">PRIVACY & COOKIE NOTICE</p>
          <p className="hover:text-red-500 cursor-pointer">TERMS & CONDITIONS</p>
          <p className="hover:text-red-500 cursor-pointer">SHOP</p>
          <p className="hover:text-red-500 cursor-pointer">UGC POLICY</p>
          <p className="hover:text-red-500 cursor-pointer">DIAGEO</p>
        </div>

        {/* Column 3 */}
        <div className="space-y-2 text-sm">
          <p className="hover:text-red-500 cursor-pointer">NEWS</p>
          <p className="hover:text-red-500 cursor-pointer">RCB TV</p>
          <p className="hover:text-red-500 cursor-pointer">SHOP T&C</p>
          <p className="hover:text-red-500 cursor-pointer">CONTACT US</p>
          <p className="hover:text-red-500 cursor-pointer">ACCESSIBILITY</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4 text-xl">
            <FaFacebook className="hover:text-red-500 cursor-pointer" />
            <FaXTwitter className="hover:text-red-500 cursor-pointer" />
            <FaInstagram className="hover:text-red-500 cursor-pointer" />
            <FaYoutube className="hover:text-red-500 cursor-pointer" />
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-gray-400 text-sm mt-10">
        © Royal Challengers Sports Pvt. Ltd.
      </div>

    </footer>
  );
}

export default Footer;