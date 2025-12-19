import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 border-t border-blue-500/40 mt-10">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 px-6">

        <div className="flex flex-col items-center sm:items-start">
          <h3 className="font-bold text-lg">Find Us</h3>
          <p>Sasaram, Rohtas(Bihar)</p>
        </div>


        <div className="flex flex-col items-center">
          <h3 className="font-bold text-lg">Call Us</h3>
          <p>+91 7808038525</p>
        </div>


        <div className="flex flex-col items-center sm:items-end">
          <h3 className="font-bold text-lg">Mail Us</h3>
        <p>harshithkdigiverse@gmail.com</p>
        </div>
        <div className="w-full text-center mt-6 sm:mt-0 sm:w-auto">
                <p>&copy; 2025 World Atlas. All rights reserved.</p>
            </div>
      </div>
    </footer>
  );
};
