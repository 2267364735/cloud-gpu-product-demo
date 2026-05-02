import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const variantClasses = {
  primary:
    'bg-primary text-white hover:bg-primary-600 focus:ring-2 focus:ring-primary-300 active:bg-primary-700',
  secondary:
    'bg-secondary text-white hover:bg-secondary-600 focus:ring-2 focus:ring-secondary-300 active:bg-secondary-700',
  outline:
    'border-2 border-white text-white hover:bg-white/10 focus:ring-2 focus:ring-white/50 active:bg-white/20',
  ghost:
    'text-white hover:bg-white/10 focus:ring-2 focus:ring-white/50 active:bg-white/20',
};

const sizeClasses = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3 text-lg',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = 'primary', size = 'md', className = '', children, ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-2
          font-medium rounded-button
          transition-all duration-200 ease-out
          hover:scale-[1.02] active:scale-[0.98]
          focus:outline-none focus:ring-offset-2 focus:ring-offset-transparent
          disabled:opacity-50 disabled:pointer-events-none
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
