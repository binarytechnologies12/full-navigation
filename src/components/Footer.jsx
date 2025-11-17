import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10 ">
        {/* logo and description */}
        <div className="">
          <h1 className="text-2xl font-bold">MyWebsite</h1>
          <p className="mt-3 text-white/89">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus
            magni harum itaque expedita quos saepe eaque sed eligendi, molestiae
            deleniti?
          </p>
        </div>

        {/* quick links */}

        <div className="text-lg font-semibold mb-3 ">
          <div className="space-y-2">
            <Link to="/">
              <p>Home</p>
            </Link>
            <Link to="about">
              <p>About</p>
            </Link>
            <Link to="contact">
              <p>Contact</p>
            </Link>
            <Link to="services">
              <p>Services</p>
            </Link>
          </div>
        </div>

        {/* contact info---------- */}
        <div className="text-lg font-semibold mb-3">
          <div className="space-x-2 text-white/80">
            <p className="">example@gmail.com</p>
            <p className="">+9234575893387</p>
            <p className="Location:world wide"></p>
          </div>
        </div>
      </div>
      {/* bottom bar */}
      <div className="text-center  w-full py-4 block bg-black/20 text-white/20 text-sm">
        {new Date().getFullYear()} MyWebsite -- All Rights Reserved.
      </div>
    </div>
  );
}

export default Footer;
