import React from "react";
import { footerData } from "../assets/Data/FooterData";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-[95%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {footerData.map((section) => (
            <div key={section.id}>
              <h2 className="text-2xl font-bold uppercase mb-5 tracking-wide">
                {section.title}
              </h2>

              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li
                    key={link.id}
                    className="text-gray-400 hover:text-white cursor-pointer transition duration-300">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
        <div className="border-t border-gray-700 mt-10 pt-6 text-center">
          <p className="text-gray-400">
            © 2026 WebNest. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}