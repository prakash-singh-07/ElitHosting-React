import React from "react";
import { assets } from "../assets/assets";
import { CircleCheck } from "lucide-react";
const Support = () => {
  return (
    <>
      <div className="py-20 bg-white ">
        <div className="container mx-auto px-6">
          <div className="flex flex-col  md:flex-row items-center">
            <div className="w-full md:w-1/2 p-8 rounded-2xl overflow-hidden">
              <img src={assets.support} alt="" />
            </div>

            <div className="w-full md:w-1/2 p-8 ml-16">
              <h1 className="text-dark text-4xl md:text-5xl font-bold mb-6">
                24/7 Support for Your Success
              </h1>

              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CircleCheck className="text-primary size-5 shrink-0 mt-1" />
                  <span>
                    Ensure support is available 24/7, including weekends and
                    holidays.
                  </span>
                </li>

                <li className="flex items-start gap-4">
                  <CircleCheck className="text-primary size-5 shrink-0 mt-1" />
                  <span>
                    Implement a CDN to deliver content quickly to users
                    worldwide.
                  </span>
                </li>

                <li className="flex items-start gap-4">
                  <CircleCheck className="text-primary size-5 shrink-0 mt-1" />
                  <span>
                    Offer various support channels such as live chat, email,
                    phone, and a ticketing system.
                  </span>
                </li>

                <li className="flex items-start gap-4">
                  <CircleCheck className="text-primary size-5 shrink-0 mt-1" />
                  <span>
                    Aim for rapid response times to customer inquiries to
                    minimize downtime and frustration.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Support;
