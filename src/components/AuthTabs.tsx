
import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Link } from 'react-router-dom';
import AuthForm from "@/components/AuthForm";
import { useLocation, useNavigate } from 'react-router-dom';

const AuthTabs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLogin = location.pathname === '/login';
  
  const handleTabChange = (value: string) => {
    navigate(`/${value}`);
  };
  
  return (
    <div className="w-full max-w-md">
      <Tabs defaultValue={isLogin ? "login" : "signup"} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login" className="mt-6 animate-fade-in">
          <AuthForm type="login" />
        </TabsContent>
        <TabsContent value="signup" className="mt-6 animate-fade-in">
          <AuthForm type="signup" />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AuthTabs;
