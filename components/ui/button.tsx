import { useTheme } from "@/constants/themeColor";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import Text from "./Text";

export interface ButtonProperties {
  onPress?: () => void;
  variant?: "primary" | "secondary" | "dark";
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  className?: string;
  children?: ReactNode;
  title?: string;
  indicatorType?: 1 | 2,
  titleIndicator?: string
}

const Button = ({
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  style,
  children,
  className,
  title,
  indicatorType,
  titleIndicator,
  ...props
}: ButtonProperties) => {
  const { colors, borderRadius, spacing, typography } = useTheme();

  const baseTextStyle: TextStyle = {
    ...typography.body,
    fontWeight: "500",
  };

  let baseClass =
    "flex-row items-center justify-center px-8 py-3 rounded-md";

  // Gestion des variantes
  let variantStyle: ViewStyle = {};
  let textStyle: TextStyle = { ...baseTextStyle };

  if (variant === "primary") {
    variantStyle = { backgroundColor: colors.primary };
    textStyle.color = colors.background;
  } else if (variant === "secondary") {
    variantStyle = {
      backgroundColor: "#efefef",
    };
  } else if (variant === "dark") {
    variantStyle = { backgroundColor: colors.dark };
    textStyle.color = colors.background;
  }

  if (disabled) {
    variantStyle = { backgroundColor: "#efefef" };
    textStyle = { color: "#A1A0A0FF" };
  }

  if (loading) {
    variantStyle = { backgroundColor: colors.waiting };
    textStyle = { color: "white" };
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={cn(baseClass, className)}
      style={[variantStyle, style, className?.includes('flex-1') && { flex: 1 }]}
      {...props}
    >
      {loading ? (indicatorType === 1 ?
        <ActivityIndicator
          color={variant === "primary" ? colors.background : colors.primary}
        /> : <Text style={textStyle}>{titleIndicator ? titleIndicator : 'Chargement' + "..."}</Text>
      ) : (
        title ? <Text style={textStyle}>{title}</Text> : children
      )}
    </TouchableOpacity>
  );
};

export default Button;
