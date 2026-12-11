import { HTMLAttributes, forwardRef } from "react";
import { Container } from "@/components/ui/Container";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  background?: "default" | "surface" | "primary" | "accent";
  className?: string;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      children,
      size = "xl",
      background = "default",
      className = "",
      ...props
    },
    ref
  ) => {
    const backgroundStyles = {
      default: "bg-background",
      surface: "bg-surface",
      primary: "bg-primary text-text-inverse",
      accent: "bg-accent text-text-on-accent",
    };

    const sizeStyles = {
      sm: "py-12 lg:py-16",
      md: "py-16 lg:py-20",
      lg: "py-20 lg:py-24",
      xl: "py-24 lg:py-32",
      "2xl": "py-32 lg:py-40",
      full: "min-h-screen flex items-center justify-center",
    };

    return (
      <section
        ref={ref}
        className={`${backgroundStyles[background]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {background !== "default" && background !== "surface" ? (
          <Container size={size === "full" ? "xl" : size}>
            {children}
          </Container>
        ) : (
          <Container size={size === "full" ? "xl" : size}>{children}</Container>
        )}
      </section>
    );
  }
);

Section.displayName = "Section";

export interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignStyles = {
    left: "text-left",
    center: "text-center mx-auto max-w-3xl",
    right: "text-right",
  };

  return (
    <header className={`${alignStyles[align]} space-y-4 ${className}`}>
      {label && (
        <span className="inline-block px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full">
          {label}
        </span>
      )}
      <h2 className="text-heading-1 font-semibold text-text-primary">
        {title}
      </h2>
      {description && (
        <p
          className={`text-body-lg text-text-secondary ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      )}
    </header>
  );
}

export interface SectionContentProps extends HTMLAttributes<HTMLDivElement> {
  columns?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const SectionContent = forwardRef<HTMLDivElement, SectionContentProps>(
  (
    {
      children,
      columns = 1,
      gap = "lg",
      className = "",
      ...props
    },
    ref
  ) => {
    const columnsStyles = {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    };

    const gapStyles = {
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-12",
    };

    return (
      <div
        ref={ref}
        className={`grid ${columnsStyles[columns]} ${gapStyles[gap]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

SectionContent.displayName = "SectionContent";