import { TextareaHTMLAttributes, forwardRef } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`
          w-full px-4 py-3 rounded-lg bg-white border border-border-light text-[15px] leading-relaxed shadow-[inset_0_1px_2px_rgba(20,37,29,0.04)]
          text-text-primary placeholder:text-text-muted
          hover:border-border-medium
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-white
          transition-all resize-y
          ${className}
        `}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";