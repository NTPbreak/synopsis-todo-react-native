import { useTheme } from "@/constants/themeColor";
import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface ButtonProperties {
  onPress?: () => void;
  variant?: "primary" | "secondary" | "dark";
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}

const Button = ({
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  style,
  children,
  ...props
}: ButtonProperties) => {
  // Le hook est appelé à l'intérieur du composant
  const { colors, borderRadius, spacing, typography } = useTheme();

  // Style de base pour tous les boutons
  const baseButtonStyle: ViewStyle = {
    paddingVertical: spacing.sm + 4, // 12px
    paddingHorizontal: spacing.xl, // 32px
    borderRadius: borderRadius.md, // 8px
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  };

  // Style de base pour le texte
  const baseTextStyle: TextStyle = {
    ...typography.body,
    fontWeight: "regular",
  };

  // Construction des styles dynamiques
  const buttonStyle = [
    baseButtonStyle,
    // Styles pour la variante "primary"
    variant === "primary" && { backgroundColor: colors.primary },
    // Styles pour la variante "secondary"
    variant === "secondary" && {
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    variant === "dark" && {
      backgroundColor: colors.dark,
    },
    // Style pour l'état désactivé
    disabled && { backgroundColor: "#cccccc" },
    style,
  ];

  const textStyle: StyleProp<TextStyle> = [
    baseTextStyle,
    variant === "primary" && { color: colors.background }, // Texte blanc sur fond primaire
    variant === "secondary" && { color: colors.primary }, // Texte primaire sur fond blanc
    disabled && { color: "#666666" },
  ];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={buttonStyle as StyleProp<ViewStyle>}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? colors.background : colors.primary}
        />
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};

export default Button;
