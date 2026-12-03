import { IoMdSend } from "react-icons/io"; 
import { AiOutlineMessage } from "react-icons/ai"; 
import { CiPhone } from "react-icons/ci"; 
import { HiOutlineMail } from "react-icons/hi"; 
import { AiOutlineUser } from "react-icons/ai"; 
import { AiOutlineClockCircle } from "react-icons/ai"; 
import { AiOutlineWhatsApp } from "react-icons/ai"; 
import { BiPhoneCall } from "react-icons/bi"; 
import { IoLocationSharp } from "react-icons/io5";
// import {location} from 'lucide-react'
import React from "react";
// import './style.css'
// import '../index.css'

export const Contact = () => {
  return (
    <main className="bg-[#2c101f] min-h-screen">
      <div className="flex justify-center items-center">
        <div className="justify-center items-center">
          <h1 className='flex justify-center text-4xl text-[#fff8e9] font-semibold mt-10 pt-10 mx-10 font-family-["Playfair Display", serif'>
            Contact Us
          </h1>

          <p className="justify-center items-center mt-2 text-[#fff8e9]">
            We'd love to hear from you! Visit us,call us or drop a message.
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 mt-10 gap-10">
        <div className="w-[80%] ml-10 pl-12 mr-0">
          
          <div className="flex text-[#fff8e9]">
            <IoLocationSharp size={50} className='mt-0 text-[#e8b94e]'/>

            <div className='px-5 mt-0'>
              <h1 className="text-[25px]">Our Address</h1>
              <p className="text-[14px]">
                Infront Of Muttha Petrol Pump, Road, 
                above Hotel Shivjimaya, Pune, Shirur,
                Maharashtra 412210
              </p>
            </div>
          </div>

          <p className="border border-[#fff8e9] mt-2 w-[90%]"></p>

          
          
          <div className="flex text-[#fff8e9] mt-5">
            <BiPhoneCall size={30} className='mt-0 text-[#e8b94e]'/>
            
            <div className='px-5 mt-0'>
              <h1 className="text-[25px]">Call us</h1>
              <p>+91 7852146397</p>
            </div>
          </div>

          <p className="border border-[#fff8e9] mt-2 w-[90%]"></p>

          
          
          <div className="flex text-[#fff8e9] mt-5">
            <AiOutlineWhatsApp size={30} className='mt-0 text-[#e8b94e]'/>

            <div className='px-5 mt-0'>
               <h1 className="text-[25px]">Whatapp order</h1>
              <p>+91 7852146397</p>
            </div>
          </div>


          <p className="border border-[#fff8e9] mt-2 w-[90%]"></p>

          
          <div className="flex text-[#fff8e9]">
            <AiOutlineClockCircle size={30} className='mt-0 text-[#e8b94e]'/>

            <div className='px-5 mt-0'>
              <h1 className="text-[25px]">Opening Hours</h1>
            <p>Mon-Sun:10:00 AM - 11:00 PM</p>
            </div>
          </div>
            
        </div>


        

        {/* 2 */}
     <div className="bg-[#30001f] p-[30px] text-white rounded-[20px]">

      {/* Map Heading */}
      <div className="flex items-center gap-[10px] mb-5 text-white">
        <IoLocationSharp className="text-[25px] text-[#ff3333]" />
        <h2 className="text-2xl">
          Find Our Restaurant
        </h2>
      </div>

      {/* Google Map */}
      <div className="w-full max-w-[600px] mx-auto overflow-hidden rounded-[20px] border-2 border-white">

        <iframe
          title="Hotel Shivjimaya Pure Veg Location"
        //  src="https://maps.google.com/maps?q=Hotel%20Shivjimaya%20Pure%20Veg%2C%20Shirur%2C%20Maharashtra&t=&z=17&output=embed"
          src="https://maps.google.com/maps?q=Hotel%20Shivjimaya%20Pure%20Veg%2C%20Shirur%2C%20Maharashtra&z=17&output=embed"
          className="block w-full h-[300px] sm:h-[350px]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

      </div>

      {/* Location Details */}
      <div className="flex items-center gap-[10px] mt-[15px]">
        <IoLocationSharp className="text-[#ff3333] text-[22px]" />
        <p>Hotel Shivjimaya Pure Veg, Shirur, Maharashtra</p>
      </div>

      {/* Direction Button */}
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=18.8279058,74.3710713"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-[15px] px-[25px] py-3 bg-[#ff3333] text-white no-underline rounded-lg transition-colors duration-300 hover:bg-[#d92323]"
      >
        Get Directions
      </a>

    </div>




        

        {/* 3 */}
        <div className='bg-[#ddc7b0] rounded-3xl mx-10'>

          <div className='flex justify-center mt-5 text-2xl'>
            <h1>Send us a Message</h1>
          </div>

          <div className='px-10'>
            <from className='px-10'>

            <div className='relative text-[18px]'>
             <AiOutlineUser className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-[25px]' />
              <input 
                className='flex border border-amber-100 rounded-full justify-center items-center px-10 pl-12 text-left h-15 mt-8 text-center  w-full outline-none'
                type="text"
                placeholder="Your Name"
              />
            </div>

            <div className='relative text-[18px]'>
            <HiOutlineMail className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-[25px]'/>
              <input 
                className='flex border border-amber-100 rounded-full justify-center items-center px-10 pl-12 text-left h-15 mt-8 text-center  w-full outline-none'
                type="text"
                placeholder="Your Email"
              />
            </div>

            <div className='relative text-[18px]'>
              <CiPhone className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-[25px]'/>
              <input 
                className='flex border border-amber-100 rounded-full justify-center items-center px-10 pl-12 text-left h-15 mt-8 text-center  w-full outline-none'
                type="text"
                placeholder="Your Phone"
              />
            </div>

            <div className='relative text-[18px] mt-5'>
              <AiOutlineMessage className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-[25px]'/>
    
              <textarea 
                className='flex border border-amber-100 rounded-full justify-center items-center px-10 py-5 pl-12 text-left h-20 mt-8 text-center resize-none w-full outline-none'
                type="text"
                placeholder="Your Message"
              />
            </div>
              
            
            <button className='flex gap-3 justify-center items-center bg-amber-200 rounded-2xl p-2 w-full mt-5 cursor-pointer font-semibold'>
              Send Message
              <IoMdSend />
            </button>
                
            </from>
          </div>
          
        </div>


      </section>
    </main>
  );
};
