import React from 'react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export function PrimaryButton({ 
  children, 
  onClick, 
  type = 'button',
  variant = 'primary',
  fullWidth = false,
  icon
}: PrimaryButtonProps) {
  const baseClasses = "px-8 py-5 rounded-xl text-lg font-semibold transition-all active:scale-95 flex items-center justify-center gap-3 shadow-lg min-h-[64px]";
  
  const variantClasses = {
    primary: "bg-sky-500 text-white hover:bg-sky-600 active:bg-sky-700",
    secondary: "bg-white text-sky-500 border-2 border-sky-500 hover:bg-sky-50",
    outline: "bg-transparent text-sky-500 border-2 border-sky-500 hover:bg-sky-50"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${widthClass}`}
    >
      {icon && <span className="text-2xl">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
