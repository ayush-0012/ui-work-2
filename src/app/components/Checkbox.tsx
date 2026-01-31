"use client";
import { clsx } from 'clsx';
import { Check, Minus } from 'lucide-react';
import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  indeterminate?: boolean;
}

export default function Checkbox({ className, indeterminate, checked, ...props }: CheckboxProps) {
  return (
    <div className={clsx("relative flex items-center justify-center w-5 h-5", className)}>
      <input
        type="checkbox"
        className="peer appearance-none w-5 h-5 border border-white/20 rounded-md bg-transparent checked:bg-primary checked:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all cursor-pointer"
        checked={checked}
        {...props}
      />
      <div className="absolute pointer-events-none opacity-0 peer-checked:opacity-100 text-white transition-opacity">
        {indeterminate ? <Minus size={14} strokeWidth={3} /> : <Check size={14} strokeWidth={3} />}
      </div>
    </div>
  );
}
