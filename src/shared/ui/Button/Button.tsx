import { useRef } from "react";
import gsap from "gsap";
import styles from "./Button.module.scss";

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Animated button: dark base, light hover (matches the reference hover behavior).
 */
export const Button = ({
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const composedClassName = className
    ? `${styles.button} ${className}`
    : styles.button;

  const toHover = () => {
    if (disabled || !btnRef.current) return;
    gsap.to(btnRef.current, {
      backgroundColor: "#d8d8db",
      color: "#0f172a",
      boxShadow: "0 12px 22px rgba(0,0,0,0.14)",
      scale: 1.02,
      duration: 0.15,
      ease: "power2.out",
    });
  };

  const toRest = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      backgroundColor: "#0c0c0d",
      color: "#ffffff",
      boxShadow: disabled ? "none" : "0 8px 18px rgba(0, 0, 0, 0.08)",
      scale: 1,
      duration: 0.15,
      ease: "power2.out",
    });
  };

  const onDown = () => {
    if (disabled || !btnRef.current) return;
    gsap.to(btnRef.current, {
      scale: 0.97,
      duration: 0.08,
      ease: "power2.out",
    });
  };

  const onUp = () => {
    if (disabled) return;
    toHover();
  };

  return (
    <button
      ref={btnRef}
      className={composedClassName}
      disabled={disabled}
      onMouseEnter={toHover}
      onMouseLeave={toRest}
      onMouseDown={onDown}
      onMouseUp={onUp}
      {...rest}
    >
      {children}
    </button>
  );
};
