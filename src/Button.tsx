import React from 'react';
import './Button.css';

// Image assets from Figma
const img = "https://www.figma.com/api/mcp/asset/fe2a290b-7906-4e8b-ae75-d80f8def8f31";
const img1 = "https://www.figma.com/api/mcp/asset/bd06edd2-9526-4a55-8791-76e9bf87a058";
const img2 = "https://www.figma.com/api/mcp/asset/5036f8c0-1450-46a8-947c-14effa3d4add";
const img3 = "https://www.figma.com/api/mcp/asset/b04a8aad-fd4f-45dd-a7f3-70aa486b2949";
const img4 = "https://www.figma.com/api/mcp/asset/de62c5ea-7e68-4abf-a1f0-628d9e799eba";
const img5 = "https://www.figma.com/api/mcp/asset/b29f28c0-7084-4203-8c4d-7e65ee8bfa45";

export type ButtonVariant = "Primary" | "Neutral" | "Subtle";
export type ButtonState = "Default" | "Hover" | "Disabled";
export type ButtonSize = "Medium" | "Small";

export interface ButtonProps {
  label?: string;
  iconEnd?: React.ReactNode | null;
  hasIconEnd?: boolean;
  hasIconStart?: boolean;
  iconStart?: React.ReactNode | null;
  variant?: ButtonVariant;
  state?: ButtonState;
  size?: ButtonSize;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  label = "Button",
  iconEnd = null,
  hasIconEnd = false,
  hasIconStart = false,
  iconStart = null,
  variant = "Primary",
  state = "Default",
  size = "Medium",
  onClick,
  className = "",
}: ButtonProps) {
  const isDisabled = state === "Disabled";
  const padding = size === "Small" ? "var(--sds-size-space-200, 8px)" : "var(--sds-size-space-300, 12px)";

  // Get styles based on variant and state
  const getStyles = () => {
    const baseStyles: React.CSSProperties = {
      borderRadius: "var(--sds-size-radius-200, 8px)",
      border: "var(--sds-size-stroke-border, 1px) solid",
      padding,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--sds-size-space-200, 8px)",
      cursor: isDisabled ? "not-allowed" : "pointer",
      boxSizing: "border-box",
      fontFamily: "var(--sds-typography-body-font-family, 'Inter', sans-serif)",
      fontSize: "var(--sds-typography-body-size-medium, 16px)",
      fontWeight: "var(--sds-typography-body-font-weight-regular, 400)",
      lineHeight: 1,
      transition: "all 0.2s ease",
    };

    if (variant === "Primary") {
      if (state === "Hover") {
        return {
          ...baseStyles,
          backgroundColor: "var(--sds-color-background-brand-hover, #1e1e1e)",
          borderColor: "var(--sds-color-border-brand-default, #2c2c2c)",
          color: "var(--sds-color-text-brand-on-brand, #f5f5f5)",
        };
      }
      if (state === "Disabled") {
        return {
          ...baseStyles,
          backgroundColor: "var(--sds-color-background-disabled-default, #d9d9d9)",
          borderColor: "var(--sds-color-border-disabled-default, #b3b3b3)",
          color: "var(--sds-color-text-disabled-on-disabled, #b3b3b3)",
        };
      }
      return {
        ...baseStyles,
        backgroundColor: "var(--sds-color-background-brand-default, #2c2c2c)",
        borderColor: "var(--sds-color-border-brand-default, #2c2c2c)",
        color: "var(--sds-color-text-brand-on-brand, #f5f5f5)",
      };
    }

    if (variant === "Neutral") {
      if (state === "Hover") {
        return {
          ...baseStyles,
          backgroundColor: "var(--sds-color-background-neutral-tertiary-hover, #cdcdcd)",
          borderColor: "var(--sds-color-border-neutral-secondary, #767676)",
          color: "var(--sds-color-text-default-default, #1e1e1e)",
        };
      }
      if (state === "Disabled") {
        return {
          ...baseStyles,
          backgroundColor: "var(--sds-color-background-disabled-default, #d9d9d9)",
          borderColor: "var(--sds-color-border-disabled-default, #b3b3b3)",
          color: "var(--sds-color-text-disabled-on-disabled, #b3b3b3)",
        };
      }
      return {
        ...baseStyles,
        backgroundColor: "var(--sds-color-background-neutral-tertiary, #e3e3e3)",
        borderColor: "var(--sds-color-border-neutral-secondary, #767676)",
        color: "var(--sds-color-text-default-default, #1e1e1e)",
      };
    }

    // Subtle variant
    if (state === "Hover") {
      return {
        ...baseStyles,
        backgroundColor: "transparent",
        borderColor: "var(--sds-color-border-default-default, #d9d9d9)",
        color: "var(--sds-color-text-default-default, #1e1e1e)",
      };
    }
    if (state === "Disabled") {
      return {
        ...baseStyles,
        backgroundColor: "var(--sds-color-background-disabled-default, #d9d9d9)",
        borderColor: "var(--sds-color-border-disabled-default, #b3b3b3)",
        color: "var(--sds-color-text-disabled-on-disabled, #b3b3b3)",
      };
    }
    return {
      ...baseStyles,
      backgroundColor: "transparent",
      border: "none",
      color: "var(--sds-color-text-neutral-default, #303030)",
    };
  };

  const getIconSrc = (position: 'start' | 'end') => {
    if (variant === "Primary") {
      if (state === "Disabled") {
        return position === 'start' ? img2 : img3;
      }
      return position === 'start' ? img : img1;
    }
    if (variant === "Neutral") {
      if (state === "Disabled") {
        return position === 'start' ? img2 : img3;
      }
      return position === 'start' ? img4 : img5;
    }
    // Subtle
    if (state === "Disabled") {
      return position === 'start' ? img2 : img3;
    }
    return position === 'start' ? img4 : img5;
  };

  const styles = getStyles();

  return (
    <button
      className={`button ${className}`}
      style={styles}
      onClick={onClick}
      disabled={isDisabled}
      data-variant={variant}
      data-state={state}
      data-size={size}
      data-node-id="4185:3778"
    >
      {hasIconStart && (
        iconStart || (
          <div className="button-icon" style={{ width: 16, height: 16, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
            <img
              alt=""
              src={getIconSrc('start')}
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          </div>
        )
      )}
      <span style={{ margin: 0, lineHeight: 1 }}>{label}</span>
      {hasIconEnd && (
        iconEnd || (
          <div className="button-icon" style={{ width: 16, height: 16, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
            <img
              alt=""
              src={getIconSrc('end')}
              style={{ width: '100%', height: '100%', display: 'block' }}
            />
          </div>
        )
      )}
    </button>
  );
}

