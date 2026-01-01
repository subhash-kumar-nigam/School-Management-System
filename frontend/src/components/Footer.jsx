import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaSkype,
  FaLinkedinIn,
} from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { Link } from "react-router-dom";


const Footer = () => {
  
const socialLinks = [
  { icon: FaTwitter, url: 'https://twitter.com/yourpage' },
  { icon: FaFacebookF, url: 'https://facebook.com/yourpage' },
  { icon: FaInstagram, url: 'https://instagram.com/yourpage' },
  { icon: FaSkype, url: 'skype:yourid?chat' },
  { icon: FaLinkedinIn, url: 'https://linkedin.com/in/yourprofile' },
];
  return (
    <footer className="bg-[#008300]




 text-white">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Useful Links */}
        <div>
      <h2 className="text-xl font-bold text-[#EF4444] mb-5">Quick Links</h2>    
          <ul className="space-y-3 text-white">
            {[
              { label: "Home", url: "/" },
              { label: "About School", url: "/about" },
              { label: "Infrastructure", url: "/infrastucture" },
              { label: "Events", url: "/events" },
              { label: "Gallery", url: "/gallery" },
              { label: "Faculty", url: "/management" },
              { label: "Terms & Conditions", url: "/terms" },
            ].map((item, idx) => (
              <li key={idx}>
              <a href={item.url} className="flex items-center gap-2 hover:text-[#EF4444]">
                  <span className="text-[#EF4444]">❯</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div>
       <h2 className="text-xl font-bold text-[#EF4444] mb-5">Our Services</h2> 
          <ul className="space-y-3 text-white">
            {[
              { label: "Transport Policy", url: "/transport" },
              { label: "Awards", url: "/awards" },
              { label: "Blogs & News", url: "/news" },
              { label: "Admission Procedure", url: "/admission" },
              { label: "Student Uniform", url: "/uniform" },
              { label: "Holidays ", url: "/holiday" },
            ].map((item, idx) => (
              <li key={idx}>
                   <a href={item.url} className="flex items-center gap-2 hover:text-[#EF4444]">
                  <span className="text-[#EF4444]">❯</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Why GVPS + Email */}
        <div>
      <h2 className="text-xl font-bold text-[#EF4444]
 mb-5">Address</h2>
          <div className="text-white  ">
           
          <p className="mb-2">
              International School
             
            Dewas Road ,
              <br />
              Vijay Nagar Indore 
            </p> 
              <p className="mb-2">
              <strong className="text-[#EF4444]">Email Address:</strong>{" "}
              admissions@International.org
            </p>
          <p className="mb-2">
              <strong className="text-[#EF4444]">Telephone No:</strong> 9786546754
            </p> 
            
          </div>
          <div className="flex">
            {/* <input
              type="email"
              placeholder="Enter your email"
              className="rounded-l-md px-4 py-2 w-full text-white"
            /> */}
                       <Link to="/online" className="bg-[#EF4444] hover:bg-yellow-700 text-white px-5 py-2 rounded-r-md me-2">
              Admission Now
            </Link>
             <Link to="/contact" className="bg-yellow-500 text-white p-3 rounded-full bg-[#1a237e] transition">
               <IoMdContact/>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-[#151111]">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
       <div className="text-gray-300 text-sm text-center md:text-left">
            © Copyright <span className="font-bold text-white">School Jabalpur</span>. All Rights Reserved <br />
            Designed by{" "}
            <a   target="_blank" href="https://novarsistech.com/" className="text-[#EF4444] hover:underline">
            Novarsis Tech 
            </a>
          </div>

          {/* Social Icons */}
         <div className="flex gap-3">
      {socialLinks.map(({ icon: Icon, url }, index) => (
        <a
          key={index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-500 text-white p-3 rounded-full hover:bg-yellow-700 transition"
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
