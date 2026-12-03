import { cn } from '@/lib/utils';
import * as React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost-light' | 'cream' | 'icon';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-urbanist text-[14px] font-semibold uppercase tracking-[1.4px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#6c4f44] disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-[#6c4f44] text-white hover:bg-[#5a4138]': variant === 'primary',
            'border border-[#e4e4e4] bg-transparent text-[#252525] hover:border-[#6c4f44] hover:text-[#6c4f44]':
              variant === 'outline',
            'border border-[#dabdb5]/50 bg-transparent text-[#f6efee] tracking-[2.8px] hover:bg-white/10':
              variant === 'ghost-light',
            'bg-[#f6efee] text-[#4b362e] hover:bg-white': variant === 'cream',
            'border border-[#f2f2f2] bg-[#fefefe] text-[#252525] hover:bg-[#f8f8f8]':
              variant === 'icon',
          },
          {
            'h-[44px] px-[18px] py-[13px]': size === 'default',
            'h-[36px] px-3 text-xs': size === 'sm',
            'h-[48px] px-[30px] py-[16px]': size === 'lg',
            'h-[44px] w-[54px] p-0': size === 'icon',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
