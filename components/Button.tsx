import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  // Changed rounded-lg to rounded-sm for a more corporate/official feel
  const baseStyles = "inline-flex items-center justify-center rounded-sm font-semibold tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1";
  
  const variants = {
    primary: "bg-official-blue text-white hover:bg-navy-900 focus:ring-official-blue shadow-sm",
    secondary: "bg-gold-500 text-white hover:bg-gold-600 focus:ring-gold-500 shadow-sm",
    danger: "bg-official-red text-white hover:bg-red-900 focus:ring-red-700 shadow-md",
    outline: "border border-official-blue text-official-blue hover:bg-navy-50",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs uppercase",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};