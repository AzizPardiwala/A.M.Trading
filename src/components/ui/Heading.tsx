import { HTMLAttributes, forwardRef, ElementType } from "react";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  variant?: "display" | "heading" | "subheading" | "caption";
  weight?: "normal" | "medium" | "semibold" | "bold";
  className?: string;
}

const variantStyles = {
  display: "text-display font-semibold tracking-tight",
  heading: "text-heading-1 font-semibold tracking-tight",
  subheading: "text-heading-2 font-medium",
  caption: "text-caption font-medium",
};

const levelStyles = {
  1: "text-heading-1 font-semibold",
  2: "text-heading-2 font-semibold",
  3: "text-heading-3 font-semibold",
  4: "text-xl font-semibold",
  5: "text-lg font-semibold",
  6: "text-base font-semibold",
};

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      children,
      level = 1,
      variant,
      weight = "semibold",
      className = "",
      ...props
    },
    ref
  ) => {
    const Tag = `h${level}` as ElementType;

    const baseStyles = levelStyles[level];
    const variantClass = variant ? variantStyles[variant] : "";
    const weightStyles = {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    };

    const combinedClassName = `${baseStyles} ${variantClass} ${weightStyles[weight]} text-text-primary ${className}`;

    return (
      <Tag
        ref={ref}
        className={combinedClassName}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Heading.displayName = "Heading";

export interface DisplayTextProps extends HTMLAttributes<HTMLParagraphElement> {
  variant?: "lead" | "body-lg" | "body" | "body-sm" | "caption";
  className?: string;
}

export const DisplayText = forwardRef<HTMLParagraphElement, DisplayTextProps>(
  (
    {
      children,
      variant = "body",
      className = "",
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      lead: "text-body-lg text-text-secondary leading-relaxed",
      "body-lg": "text-body-lg text-text-secondary leading-relaxed",
      body: "text-body text-text-secondary leading-normal",
      "body-sm": "text-body-sm text-text-muted leading-normal",
      caption: "text-caption text-text-muted leading-normal",
    };

    return (
      <p
        ref={ref}
        className={`${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </p>
    );
  }
);

DisplayText.displayName = "DisplayText";

export interface TextProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "muted" | "inverse" | "accent" | "success" | "warning" | "error";
  weight?: "normal" | "medium" | "semibold" | "bold";
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  className?: string;
}

export const Text = forwardRef<HTMLSpanElement, TextProps>(
  (
    {
      children,
      variant = "primary",
      weight = "normal",
      size = "base",
      className = "",
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      primary: "text-text-primary",
      secondary: "text-text-secondary",
      muted: "text-text-muted",
      inverse: "text-text-inverse",
      accent: "text-accent",
      success: "text-success",
      warning: "text-warning",
      error: "text-error",
    };

    const weightStyles = {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    };

    const sizeStyles = {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
    };

    return (
      <span
        ref={ref}
        className={`${variantStyles[variant]} ${weightStyles[weight]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Text.displayName = "Text";