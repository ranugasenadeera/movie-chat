
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { MessageCircle, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  const handleLogout = () => {
    localStorage.setItem('isLoggedIn', 'false');
    window.location.href = '/';
  };
  
  return (
    <nav className="py-4 px-6 sm:px-10 bg-white/80 backdrop-blur-md shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <MessageCircle className="h-6 w-6 text-chatbot-purple" />
          <span className="text-xl font-bold bg-gradient-to-r from-chatbot-purple to-chatbot-magenta text-transparent bg-clip-text">Lumo Chat</span>
        </Link>
        
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link to="/chat">
                <Button variant="ghost" className="text-gray-700 hover:text-chatbot-purple">
                  Chat
                </Button>
              </Link>
              <Button onClick={handleLogout} variant="outline" className="border-chatbot-purple text-chatbot-purple hover:bg-chatbot-purple/10">
                Logout
              </Button>
            </>
          ) : (
            <>
              {location.pathname !== '/login' && (
                <Link to="/login">
                  <Button variant="ghost" className="flex items-center gap-1">
                    <LogIn className="h-4 w-4" /> 
                    <span>Login</span>
                  </Button>
                </Link>
              )}
              
              {location.pathname !== '/signup' && (
                <Link to="/signup">
                  <Button className="bg-chatbot-purple hover:bg-chatbot-purple/90 flex items-center gap-1">
                    <UserPlus className="h-4 w-4" />
                    <span>Sign Up</span>
                  </Button>
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
