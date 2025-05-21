
import React from 'react';
import Navbar from "@/components/Navbar";
import AuthTabs from "@/components/AuthTabs";

const Signup = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-20 pb-10">
        <AuthTabs />
      </div>
      
      {/* Decorative Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-chatbot-magenta opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-chatbot-purple opacity-10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Signup;
