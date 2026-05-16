import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
const Contact = () => {
  return (
    <>
      <div className="py-40 bg-white ">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-dark/80">
              Have questions? Our team is here to help you with any inquiries
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-full md:w-1/2 shadow p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor=""
                    className="block text-dark/80 font-semibold mb-2"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter first name"
                    className="w-full px-6 py-2 ronded border border-dark/20 outline-none placeholder:text-dark/50 placeholder:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor=""
                    className="block text-dark/80 font-semibold mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter last name"
                    className="mb-6 w-full px-6 py-2 ronded border border-dark/20 outline-none placeholder:text-dark/50 placeholder:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor=""
                  className="block text-dark/80 font-semibold mb-2"
                >
                  Email Address
                </label>
                <input
                  type="text"
                  placeholder="Enter email address"
                  className="mb-6 w-full px-6 py-2 ronded border border-dark/20 outline-none placeholder:text-dark/50 placeholder:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor=""
                  className="block text-dark/80 font-semibold mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full mb-6 px-6 py-2 ronded border border-dark/20 outline-none placeholder:text-dark/50 placeholder:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor=""
                  className="block text-dark/80 font-semibold mb-2"
                >
                  Message
                </label>
                <textarea
                  type="textarea"
                  className="w-full mb-6 h-40 px-6 py-2 ronded border border-dark/20 outline-none\"
                />
              </div>

              <button className="text-white bg-primary font-semibold text-center w-full px-6 py-3">
                Send Message
              </button>
            </div>

            {/* Second Half  */}

            <div className="w-full md:w-1/2">
              <div className="shadow p-12 gap-4">
                <h1 className="text-3xl md:text-4xl font-bold text-dark mb-6">
                  Contact Information
                </h1>

                <ul>
                  <li className="flex items-center gap-4 mb-6">
                    <MapPin className="text-primary" size={40} />
                    <span className="text-xl text-dark/80">
                      123 Cloud Street, San Francisco, CA 94103
                    </span>
                  </li>

                  <li className="flex items-center gap-4 mb-6">
                    <Phone className="text-primary" size={40} />
                    <span className="text-xl text-dark/80">+5469875</span>
                  </li>
                  <li className="flex items-center gap-4 mb-6">
                    <Mail className="text-primary" size={40} />
                    <span className="text-xl text-dark/80">
                      elithosting@gmail.com
                    </span>
                  </li>
                </ul>
              </div>

              <div className="shadow px-12 pt-12 py-4 mt-17">
                <h1 className="text-3xl text-dark font-bold mb-6">
                  Support Hours
                </h1>

                <ul className="space-y-4">
                  <li className="flex justify-between items-center">
                    <span className="text-dark/80">Monday-Friday</span>
                    <span className="text-xl font-bold text-dark">24/7</span>
                  </li>

                  <li className="flex justify-between items-center">
                    <span className="text-dark/80">Saturday</span>
                    <span className="text-xl font-bold text-dark">24/7</span>
                  </li>

                  <li className="flex justify-between items-center">
                    <span className="text-dark/80">Sunday</span>
                    <span className="text-xl font-bold text-dark">24/7</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
