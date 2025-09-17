import { useTheme } from "@/constants/themeColor";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import { Text as RNText, StyleProp, TextStyle } from "react-native";

interface TextProperties {
  children: ReactNode;
  variant?: "h1" | "h2" | "h3" | "body" | "caption";
  color?: string;
  align?: "left" | "right" | "center" | "justify";
  style?: StyleProp<TextStyle>;
  className?: string;
}

export const Text = ({
  children,
  variant = "body",
  color,
  align = "left",
  style,
  className,
  ...props
}: TextProperties) => {
  const { colors, typography } = useTheme();

  const baseColorText: TextStyle = {
    color: color || colors.text,
    textAlign: align,
  };

  const textVariante = (() => {
    switch (variant) {
      case "h1":
        return typography.h1;
      case "h2":
        return typography.h2;
      case "h3":
        return typography.h3;
      case "caption":
        return typography.caption;
      case "body":
      default:
        return typography.body;
    }
  })();

  const textStyle: StyleProp<TextStyle> = [baseColorText, textVariante, style];

  return (
    <RNText
      style={textStyle}
      className={cn(`text-${align}`, className)}
    >
      {children}
    </RNText>
  );
};

export default Text;
