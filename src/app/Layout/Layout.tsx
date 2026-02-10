import type { ReactNode } from "react";
import { Header } from "../../shared/ui/Header";
import { Footer } from "../../shared/ui/Footer";
import styles from "./Layout.module.scss";
import { classNames } from "shared/lib/classNames";
import { Provider } from "react-redux";
import { store } from "shared/store/store";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <Provider store={store}>
      <div className={classNames(styles.layout, {})}>
        <Header />
        <main className={classNames(styles.main, {})}>{children}</main>
        <Footer />
      </div>
    </Provider>
  );
};
