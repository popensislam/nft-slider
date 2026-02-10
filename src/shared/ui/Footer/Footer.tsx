import { classNames } from "shared/lib/classNames";
import styles from "./Footer.module.scss";

import WaveIcon from "shared/assets/wave.svg?react";

const defaultLinks = [
  "Privacy Policy",
  "Term & Conditions",
  "About Us",
  "Contact",
];

export const Footer = ({ links = defaultLinks }: { links?: string[] }) => {
  return (
    <footer className={classNames(styles.footer, {}, ["app-scale-bottom"])}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <Brand />
          <nav className={styles.nav} aria-label="Footer">
            {links.map((link) => (
              <a key={link} className={styles.link} href="#">
                {link}
              </a>
            ))}
          </nav>
        </div>

        <hr className={styles.divider} />

        <div className={styles.bottomRow}>© 2023</div>
        <div
          className={classNames(styles.bottomRow, {}, [styles.bottomRowMobile])}
        >
          © 2023 DiveSea All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

function Brand() {
  return (
    <a className={styles.brand} href="#" aria-label="DiveSea">
      <WaveIcon fill="white" />
      DiveSea
    </a>
  );
}
