import { CSSProperties, PropsWithChildren } from "react";
import styles from "./Flex.module.scss";
import { useWindowSize } from "shared/hooks/useWindowSize";

type Direction = "row" | "column";
type Justify = "start" | "center" | "end" | "between" | "around";
type Align = "start" | "center" | "end" | "stretch";
type Gap = number | string;

interface FlexProps extends PropsWithChildren {
  direction?: Direction;
  justify?: Justify;
  align?: Align;
  gap?: Gap;
  wrap?: boolean;
  className?: string;
  style?: CSSProperties;
  mobileStyle?: CSSProperties;
  mobileGap?: Gap;
}

const mapJustify: Record<Justify, CSSProperties["justifyContent"]> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
};

const mapAlign: Record<Align, CSSProperties["alignItems"]> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
};

export const Flex = ({
  direction = "row",
  justify = "start",
  align = "center",
  gap,
  wrap = false,
  className = "",
  style,
  mobileStyle,
  children,
  mobileGap,
}: FlexProps) => {
  const windowWidth = useWindowSize();

  const isMobile = windowWidth && windowWidth <= 575;

  const coreGap = isMobile ? (mobileGap ?? gap) : gap;

  const coreStyle = isMobile ? (mobileStyle ?? style) : style;

  const inlineStyle: CSSProperties = {
    flexDirection: direction,
    justifyContent: mapJustify[justify],
    alignItems: mapAlign[align],
    flexWrap: wrap ? "wrap" : "nowrap",
    gap: coreGap,
    ...coreStyle,
  };

  const composed = className ? `${styles.flex} ${className}` : styles.flex;

  return (
    <div className={composed} style={inlineStyle}>
      {children}
    </div>
  );
};
