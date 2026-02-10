import type { ComponentProps, CSSProperties, ReactNode } from "react";

import styles from "./Typography.module.scss";
import { classNames } from "shared/lib/classNames";

export type TypographyVariant = "title1" | "label";

type TypographyTag = "h1" | "h2" | "h3" | "h4" | "h5" | "div" | "p";

export type TypographyProps<Tag extends TypographyTag> = ComponentProps<Tag> & {
  variant: TypographyVariant;
  tag?: TypographyTag;
  children: ReactNode;
  fontSize?: CSSProperties["fontSize"];
  fontWeight?: CSSProperties["fontWeight"];
  width?: string | number;
  minWidth?: string | number;
  lineHeight?: string | number;
};

export const Typography = <Tag extends TypographyTag = "p">({
  variant,
  tag = "p",
  children,
  className,
  fontSize,
  width,
  minWidth,
  lineHeight,
  color,
  fontWeight,
  ...props
}: TypographyProps<Tag>) => {
  const Component = tag;

  return (
    <Component
      className={classNames(styles[variant], {}, [className])}
      {...props}
      style={{
        ...props.style,
        lineHeight,
        width,
        minWidth,
        fontWeight,
        fontSize,
        color,
      }}
    >
      {children}
    </Component>
  );
};
