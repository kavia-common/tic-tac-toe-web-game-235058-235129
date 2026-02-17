import React from "react";
import PropTypes from "prop-types";

/**
 * Button component for consistent style across the Tic Tac Toe frontend.
 *
 * PUBLIC_INTERFACE
 * @param {React.ReactNode} children - Button label or content.
 * @param {'primary'|'secondary'|'success'|'error'} variant - Button color variant. Defaults to 'primary'.
 * @param {boolean} disabled - If true, disables the button.
 * @param {function} onClick - Click handler function.
 * @param {string} type - Button type ('button', 'submit', 'reset').
 * @param {string} className - Additional class names to apply.
 * @returns {JSX.Element}
 *
 * Usage:
 *   <Button variant="primary" onClick={...}>Play</Button>
 */
/**
 * PUBLIC_INTERFACE
 * GlobalButton component for consistent style across the Tic Tac Toe frontend.
 *
 * @param {React.ReactNode} children - Button label or content.
 * @param {'primary'|'secondary'|'success'|'error'} variant - Button color variant. Defaults to 'primary'.
 * @param {boolean} disabled - If true, disables the button.
 * @param {function} onClick - Click handler function.
 * @param {string} type - Button type ('button', 'submit', 'reset').
 * @param {string} className - Additional class names to apply.
 * @returns {JSX.Element}
 *
 * Usage:
 *   <GlobalButton variant="primary" onClick={...}>Play</GlobalButton>
 */
export default function GlobalButton({
  children,
  variant = "primary",
  disabled = false,
  onClick,
  type = "button",
  className = "",
  ...props
}) {
  // Define color variants according to the style guide
  const variantColors = {
    primary: {
      bg: "bg-[#3b82f6]",
      hover: "hover:bg-[#2563eb]",
      text: "text-white"
    },
    secondary: {
      bg: "bg-[#64748b]",
      hover: "hover:bg-[#475569]",
      text: "text-white"
    },
    success: {
      bg: "bg-[#06b6d4]",
      hover: "hover:bg-[#0891b2]",
      text: "text-white"
    },
    error: {
      bg: "bg-[#EF4444]",
      hover: "hover:bg-[#dc2626]",
      text: "text-white"
    }
  };

  const colors = variantColors[variant] || variantColors.primary;

  // Styles: minimal, rounded, responsive, smooth transition, focus ring for accessibility
  const baseStyles = [
    "px-5",
    "py-2",
    "rounded-md",
    "font-semibold",
    "focus:outline-none",
    "focus:ring-2",
    "focus:ring-offset-2",
    "transition",
    "duration-150",
    "ease-in-out",
    "disabled:opacity-60",
    "disabled:cursor-not-allowed",
    colors.bg,
    colors.hover,
    colors.text,
    "shadow-sm"
  ].join(" ");

  return (
    <button
      type={type}
      className={`${baseStyles} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

GlobalButton.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(["primary", "secondary", "success", "error"]),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  className: PropTypes.string,
};
