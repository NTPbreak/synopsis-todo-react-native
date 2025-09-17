import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";

interface CardProperties {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  className?: string,
  variant?: "default" | "outline";
}
export default function Card({
  children,
  style,
  className,
  variant = "default",
  ...props
}: CardProperties) {
  return (
    <View
      style={style}
      className={cn("rounded-xl border-2 border-gray-200 ", ` ${variant === "outline" ? "border border-border" : ""}`
        , className)}
    >
      {children}
    </View>
  );
}
