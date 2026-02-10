import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.scss";

import WaveIcon from "shared/assets/wave.svg?react";
import { classNames } from "shared/lib/classNames";
import { Flex } from "../Flex";
import { AnimatedHamburger } from "../AnimatedHamburger";
import { useWindowSize } from "shared/hooks/useWindowSize";
import gsap from "gsap";

const defaultItems = ["Discover", "Creators", "Sell", "Stats"];

export const Header = ({ items = defaultItems }: { items?: string[] }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const headerRef = useRef<HTMLHeadElement>(null);

  const windowWidth = useWindowSize();

  const isMobile = windowWidth && windowWidth <= 575;

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 16);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handler = () => {
      if (window.innerWidth > 575 && isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [isMenuOpen]);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -100 },
      {
        y: 0,
      },
    );
  }, []);

  return (
    <>
      <div className={styles.block} />

      <header
        ref={headerRef}
        className={classNames(
          styles.headerWrapper,
          {
            [styles.scrolled]: isScrolled,
            [styles.headerOpen]: isMenuOpen,
          },
          ["app-scale"],
        )}
      >
        <div className={styles.header}>
          <Flex justify="between" mobileStyle={{ width: "100%" }}>
            <Flex gap={6} align="center">
              <div className={styles.logo} aria-label="Logo">
                <WaveIcon fill="#141416" />
              </div>

              <span className={styles.logoTitle}>DiveSea</span>
            </Flex>

            <AnimatedHamburger
              className={styles.burger}
              isOpen={isMenuOpen}
              setIsOpen={setIsMenuOpen}
            />
          </Flex>

          {isMobile && isMenuOpen && <hr className={styles.divider} />}
          <nav className={styles.nav} aria-label="Main">
            {items.map((item) => (
              <span key={item} className={styles.navItem}>
                {item.toUpperCase()}
              </span>
            ))}
          </nav>
        </div>
      </header>

      <div
        className={classNames(styles.overlay, {
          [styles.overlayOpen]: isMenuOpen,
        })}
      ></div>
    </>
  );
};
