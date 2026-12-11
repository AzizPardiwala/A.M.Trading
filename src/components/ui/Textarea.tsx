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
          w-full px-4 py-3 rounded-lg bg-white border border-border-light
          text-text-primary placeholder:text-text-muted
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
          transition-colors resize-none
          ${className}
        `}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";