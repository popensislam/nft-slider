import { classNames } from "shared/lib/classNames";
import styles from "./AnimatedHamburger.module.scss";
import { Dispatch, SetStateAction } from "react";

interface AnimatedHamburgerProps {
  color?: string;
  size?: number;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  className?: string;
}
export const AnimatedHamburger = ({
  color = "black",
  size = 40,
  isOpen,
  setIsOpen,
  className,
}: AnimatedHamburgerProps) => {
  const barHeight = 2;
  const barWidth = size * 0.875;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={classNames(
        styles.hamburger,
        {
          [styles.open]: isOpen,
          [styles.close]: !isOpen,
        },
        [className],
      )}
      style={{ width: size, height: size }}
      onClick={toggleMenu}
    >
      <div
        className={classNames(styles.bar, {}, [styles.bar1])}
        style={{
          background: color,
          width: barWidth,
          height: barHeight,
        }}
      ></div>
      <div
        className={classNames(styles.bar, {}, [styles.bar2])}
        style={{
          background: color,
          width: barWidth,
          height: barHeight,
        }}
      ></div>
      <div
        className={classNames(styles.bar, {}, [styles.bar3])}
        style={{
          background: color,
          width: barWidth,
          height: barHeight,
        }}
      ></div>
    </div>
  );
};
