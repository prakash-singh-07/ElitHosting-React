import React from "react";
import { CircleCheck } from "lucide-react";
const Pricing = () => {
  return (
    <>
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl text-dark font-bold mb-6">
             
              Choose Hoisting Plan
            </h1>
            <p className="text-dark/80 max-w-md mx-auto">
              Globally incubate next-generation e-services via state of the art
              technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* First Grid  */}
            <div className="bg-white rounded-2xl shadow overflow-hidden p-10 border border-primary/70">
              <h3 className="text-3xl text-dark font-bold mb-6">Started</h3>
              <p className="text-dark/80 mb-6">
                Perfect for small website and blogs
              </p>

              <p className="text-dark/80 mb-8">
                <span className="text-3xl text-dark font-bold ">$2.99</span>
                <span>Month</span>
              </p>

              <button className="w-full px-6 py-2.5 bg-gray-200 rounded text-center cursor-pointer">
               
                Get Started
              </button>

              <ul className="mt-8 space-y-4 ">
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">1 Website</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">10 GB SSD Storage</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">Unlimited Bandwidth</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">Free SSL Certificate</span>
                </li>
              </ul>
            </div>

            {/* Second Grid  */}
            <div className="relative bg-white rounded-2xl shadow overflow-hidden p-10 border border-primary/70">
              <div className="absolute py-2 bg-primary text-white px-6  rounded-bl-2xl top-0 right-0">
                <span>Popular</span>
              </div>
              <h3 className="text-3xl text-dark font-bold mb-6">Business</h3>
              <p className="text-dark/80 mb-6">Ideal for business growing</p>

              <p className="text-dark/80 mb-8">
                <span className="text-3xl text-dark font-bold ">$6.99</span>
                <span>Month</span>
              </p>

              <button className="w-full px-6 py-2.5 bg-primary text-white font-bold rounded text-center cursor-pointer">
               
                Get Started
              </button>

              <ul className="mt-8 space-y-4 ">
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">1 Website</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">50 GB SSD Storage</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">Unlimited Bandwidth</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">Free SSL Certificate</span>
                </li>
              </ul>
            </div>

            {/* Third grid  */}
            <div className="bg-white rounded-2xl shadow overflow-hidden p-10 border border-primary/70">
              <h3 className="text-3xl text-dark font-bold mb-6">Enterprise</h3>
              <p className="text-dark/80 mb-6">For high-traffic websites</p>

              <p className="text-dark/80 mb-8">
                <span className="text-3xl text-dark font-bold ">$12.99</span>
                <span>Month</span>
              </p>

              <button className="w-full px-6 py-2.5 bg-gray-200 rounded text-center cursor-pointer">
               
                Get Started
              </button>

              <ul className="mt-8 space-y-4 ">
                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">1 Website</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">10 GB SSD Storage</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">Unlimited Bandwidth</span>
                </li>

                <li className="flex items-center gap-2">
                  <CircleCheck className="text-primary" />
                  <span className="text-dark/80">Free SSL Certificate</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;
