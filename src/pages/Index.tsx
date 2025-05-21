
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { MessageCircle, Sparkles, UserCircle, Zap } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-chatbot-purple to-chatbot-magenta text-transparent bg-clip-text">
            Next-Gen AI Chat Experience
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Engage with our intelligent chatbot designed to provide seamless, human-like conversations.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup">
              <Button className="bg-chatbot-purple hover:bg-chatbot-purple/90 text-lg px-6 py-6 h-auto">
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="border-chatbot-purple text-chatbot-purple hover:bg-chatbot-purple/10 text-lg px-6 py-6 h-auto">
                Login
              </Button>
            </Link>
          </div>
          
          <div className="mt-16 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="p-6 bg-gray-50 border-b">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="mx-auto text-sm font-medium text-gray-500">Lumo Chat</div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="chat-bubble-bot max-w-[60%]">
                <p className="p-3">Hi there! I'm Lumo, your AI assistant. How can I help you today?</p>
              </div>
              <div className="chat-bubble-user max-w-[60%] ml-auto">
                <p className="p-3">Can you tell me more about your features?</p>
              </div>
              <div className="chat-bubble-bot max-w-[60%]">
                <p className="p-3">Of course! I can help with answering questions, provide recommendations, assist with tasks, and have natural conversations. What would you like to know more about?</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-chatbot-purple rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Responses</h3>
              <p className="text-gray-600">AI-powered responses that understand context and provide relevant information.</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-chatbot-magenta rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Get instant responses with our optimized AI processing technology.</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-chatbot-purple rounded-lg flex items-center justify-center mb-4">
                <UserCircle className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Personalized</h3>
              <p className="text-gray-600">Learns from your interactions to provide more personalized experiences.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 px-6 mt-auto bg-gray-100">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="h-5 w-5 text-chatbot-purple" />
            <span className="font-bold text-lg">Lumo Chat</span>
          </div>
          <p className="text-sm">© 2023 Lumo Chat. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
