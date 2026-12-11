"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-body-sm font-medium text-text-primary mb-1.5">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-4 py-3 rounded-lg bg-white border border-border-light",
            "text-text-primary placeholder:text-text-muted",
            "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
            "transition-colors",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-error focus:ring-error focus:border-error",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          {...props}
        />
        {error && (
          <p id={errorId} className="mt-1.5 text-body-sm text-error" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className="mt-1.5 text-body-sm text-text-muted">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

interface MultiSelectProps {
  value: string[];
  onValueChange: (value: string[]) => void;
  name?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
  className?: string;
  disabled?: boolean;
  error?: string;
  helperText?: string;
}

export function MultiSelect({
  value,
  onValueChange,
  name,
  placeholder = "Select options...",
  options,
  className,
  disabled,
  error,
  helperText,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        contentRef.current &&
        !contentRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOpen = () => setIsOpen(prev => !prev);
  const close = () => setIsOpen(false);

  const handleSelect = (optionValue: string) => {
    setIsOpen(false);
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    onValueChange(newValue);
  };

  const displayValue = value.length === 0
    ? placeholder
    : value.length <= 2
      ? value.map(v => options.find(o => o.value === v)?.label || v).join(", ")
      : `${value.length} selected`;

  return (
    <div className={cn("w-full", className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={toggleOpen}
        disabled={disabled}
        className={cn(
          "w-full px-4 py-3 rounded-lg bg-white border border-border-light",
          "text-left text-text-primary",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
          "transition-colors",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error && "border-error focus:ring-error focus:border-error",
          className
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={placeholder}
      >
        <span className={cn("flex-1", value.length === 0 && "text-text-muted")}>
          {displayValue}
        </span>
        {isOpen ? <ChevronUp className="h-5 w-5 flex-shrink-0" /> : <ChevronDown className="h-5 w-5 flex-shrink-0" />}
      </button>

      {isOpen && (
        <div
          ref={contentRef}
          className="absolute z-50 mt-1 w-full max-h-60 overflow-auto rounded-lg bg-white border border-border-light shadow-lg"
          role="listbox"
          aria-multiselectable="true"
        >
          {options.map(option => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value.includes(option.value)}
              onClick={() => handleSelect(option.value)}
              className="w-full px-4 py-3 text-left hover:bg-surface transition-colors flex items-center gap-2"
            >
              <Check
                className={cn(
                  "h-4 w-4 flex-shrink-0",
                  value.includes(option.value) ? "text-primary" : "text-transparent"
                )}
              />
              <span className="text-body text-text-primary">{option.label}</span>
            </button>
          ))}
        </div>
      )}

      {error && <p className="mt-1.5 text-body-sm text-error" role="alert">{error}</p>}
      {helperText && !error && <p className="mt-1.5 text-body-sm text-text-muted">{helperText}</p>}
    </div>
  );
}

// Export the multi-select components that ContactForm expects
export interface SelectTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ children, className, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "w-full px-4 py-3 rounded-lg bg-white border border-border-light",
        "text-left text-text-primary",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
        "transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);
SelectTrigger.displayName = "SelectTrigger";

export interface SelectValueProps {
  placeholder?: string;
  children?: React.ReactNode;
}

export function SelectValue({ placeholder, children }: SelectValueProps) {
  return <span className={cn("flex-1", !children && "text-text-muted")}>{children || placeholder}</span>;
}

export interface SelectContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "absolute z-50 mt-1 w-full max-h-60 overflow-auto rounded-lg bg-white border border-border-light shadow-lg",
        className
      )}
      role="listbox"
      aria-multiselectable="true"
      {...props}
    >
      {children}
    </div>
  )
);
SelectContent.displayName = "SelectContent";

export interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export const SelectItem = React.forwardRef<HTMLButtonElement, SelectItemProps>(
  ({ value, children, disabled, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      role="option"
      value={value}
      disabled={disabled}
      className={cn(
        "w-full px-4 py-3 text-left hover:bg-surface transition-colors flex items-center gap-2",
        "focus:outline-none focus:ring-2 focus:ring-primary",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      aria-selected="false"
      {...props}
    >
      <Check className="h-4 w-4 flex-shrink-0 text-transparent" />
      <span className="text-body text-text-primary">{children}</span>
    </button>
  )
);
SelectItem.displayName = "SelectItem";