import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ children, as: Component = 'div', className = '', ...props }, ref) => {
    const Tag = Component as React.ElementType;
    return (
      <Tag
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Container.displayName = 'Container';
