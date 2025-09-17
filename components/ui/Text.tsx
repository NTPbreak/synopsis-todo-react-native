import { useTheme } from "@/constants/themeColor";
import React, { ReactNode } from "react";
import { Text as RNText, StyleProp, TextStyle } from "react-native";

interface TextProperties {
  children: ReactNode;
  variant?: "h1" | "h2" | "h3" | "body" | "caption"; // optionnel
  color?: string; // optionnel
  align?: "left" | "right" | "center" | "justify"; // plus complet
  style?: StyleProp<TextStyle>; // optionnel
}

export const Text = ({
  children,
  variant = "body",
  color,
  align = "left",
  style,
  ...props
}: TextProperties) => {
  const { colors, typography } = useTheme();

  const baseColorText: TextStyle = {
    color: color || colors.text, // priorité à la prop color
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
    <RNText style={textStyle} {...props}>
      {children}
    </RNText>
  );
};

export default Text;
