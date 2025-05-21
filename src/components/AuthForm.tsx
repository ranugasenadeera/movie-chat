
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

type AuthFormProps = {
  type: 'login' | 'signup';
};

const AuthForm = ({ type }: AuthFormProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This is a mock authentication for demo purposes
    // In a real app, you would connect this to a backend
    if (type === 'login') {
      // Mock successful login
      localStorage.setItem('isLoggedIn', 'true');
      toast({
        title: "Login successful!",
        description: "Welcome back to Lumo Chat!",
      });
      navigate('/chat');
    } else {
      // Mock successful signup
      localStorage.setItem('isLoggedIn', 'true');
      toast({
        title: "Account created!",
        description: "Welcome to Lumo Chat!",
      });
      navigate('/chat');
    }
  };

  return (
    <Card className="w-full max-w-md shadow-xl border-0">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          {type === 'login' ? 'Welcome Back!' : 'Create an Account'}
        </CardTitle>
        <CardDescription>
          {type === 'login' 
            ? 'Enter your credentials to access your account'
            : 'Fill in your details to get started with Lumo Chat'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'signup' && (
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-chatbot-purple to-chatbot-magenta hover:opacity-90 transition-opacity"
          >
            {type === 'login' ? 'Login' : 'Sign Up'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center border-t pt-4">
        {type === 'login' ? (
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Button variant="link" onClick={() => navigate('/signup')} className="p-0 h-auto text-chatbot-purple">
              Sign up
            </Button>
          </p>
        ) : (
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Button variant="link" onClick={() => navigate('/login')} className="p-0 h-auto text-chatbot-purple">
              Login
            </Button>
          </p>
        )}
      </CardFooter>
    </Card>
  );
};

export default AuthForm;
