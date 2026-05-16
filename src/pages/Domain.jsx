import React from "react";
import { domainData } from "../assets/assets";
import { MoveRight } from "lucide-react";

const Domain = () => {
  return (
    <>
      <div className="py-40 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Find Best Unique Domains Checker!
            </h1>
            <p className="text-xl text-dark/80">
              Web Hosting, Domain Name and Hosting Center Solutions
            </p>
          </div>

          <div className="bg-white rounded-xl max-w-3xl mx-auto p-8 mb-16">
            <div className="flex flex-col md:flex-row">
              <input
                type="text"
                className="flex-grow px-4 py-2 border border-primary rounded-l-md outline-none "
                placeholder="Search for your domain"
              />
              <select className="px-4 py-3 border border-primary border-l-0 outline-none">
                <option value="">.com</option>
                <option value="">.in</option>
                <option value="">.net</option>
                <option value="">.co</option>
                <option value="">.io</option>
              </select>
              <button className="bg-primary text-white px-6 py-3 md:rounded-r-md font-medium cursor-pointer">
                Search
              </button>
            </div>
          </div>

          <div className="mt-40 text-center">
            <h1 className="max-w-2xl mx-auto text-4xl md:text-5xl text-dark font-bold ">
              EliteHost Straight forward Domain Pricing
            </h1>
          </div>

          <div className="grid gris-cols-1 md:grid-cols-4 mt-16  gap-8">
            {domainData.map((data, idx) => (
              <div key={idx} className="p-10 border border-primary rounded-2xl">
                <img src={data.image} className="mb-6" alt="" />
                <p className="text-dark/80 mb-6">{data.content}</p>
                <h1 className="text-dark text-xl font-bold mb-6">
                  {data.price}
                </h1>
                <a
                  href="#"
                  className="text-primary font-bold flex items-center gap-2 hover:underline"
                >
                  Get Offer
                  <MoveRight className="" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Domain;
