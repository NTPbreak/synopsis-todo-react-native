import React, { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";

interface CardProperties {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: "default" | "outline";
}
export default function Card({
  children,
  style,
  variant = "default",
  ...props
}: CardProperties) {
  return (
    <View
      style={style}
      className={`
        p-4
        bg-background
        rounded-md
        ${variant === "outline" ? "border border-border" : ""}
      `}
    >
      {children}
    </View>
  );
}
