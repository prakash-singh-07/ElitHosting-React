import React from "react";
import { MoveRight } from "lucide-react";
import { assets } from "../assets/assets";
const Feacture = () => {
  return (
    <>
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl text-dark font-bold mb-4">
              We Provide Hosting Solution
            </h1>
            <p className="text-dark/80 max-w-xl mx-auto">
              elect your solution and we will help you narrow down our best
              high-speed options to fit your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 ">
            <div className="bg-white p-12 rounded-2xl border border-primary">
              <img src={assets.Share} className="mb-6" alt="" />
              <h3 className="text-xl text-dark font-bold mb-4">
                Shared Hosting
              </h3>
              <p className="text-dark/80 mb-6">
                Shared Hosting The most popular hosting plan available and comes
                at one of the most
              </p>

              <a href="#" className="flex items-center gap-2">
                View Deatails
                <MoveRight />
              </a>
            </div>

            <div className="bg-white p-12 rounded-2xl border border-primary">
              <img src={assets.Wordpress} className="mb-6" alt="" />
              <h3 className="text-xl text-dark font-bold mb-4">
                Wordpress Hosting
              </h3>
              <p className="text-dark/80 mb-6">
                WordPress Hosting gives you speed and performance with a full of
                features.
              </p>

              <a href="#" className="flex items-center gap-2">
                View Deatails
                <MoveRight />
              </a>
            </div>

            <div className="bg-white p-12 rounded-2xl border border-primary">
              <img src={assets.Clout} className="mb-6" alt="" />
              <h3 className="text-xl text-dark font-bold mb-4">
                Clout Hosting
              </h3>
              <p className="text-dark/80 mb-6">
                Earn additional revenue or support your customers with
                easy-to-use reseller.
              </p>

              <a href="#" className="flex items-center gap-2">
                View Deatails
                <MoveRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Feacture;
