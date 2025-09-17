import { useTheme } from "@/constants/themeColor";
import { User } from "lucide-react-native";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";

interface AvatarProperties {
  size?: "lg" | "md" | "sm" | "xs";
  src?: ImageSourcePropType;
  circle?: boolean;
  rounded?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Avatar({
  size = "md",
  src,
  circle = false,
  rounded = false,
  style,
}: AvatarProperties) {
  const { colors, borderRadius } = useTheme();

  const avatarSize = {
    xs: 24,
    sm: 32,
    md: 48,
    lg: 64,
  }[size];

  const avatarStyle: StyleProp<ViewStyle> = [
    {
      width: avatarSize,
      height: avatarSize,
      backgroundColor: colors.dark,
      borderRadius: circle ? avatarSize / 2 : rounded ? borderRadius.md : 0,
    },
    style,
  ];

  return (
    <View
      style={avatarStyle}
      className="
        overflow-hidden
        items-center justify-center
      "
    >
      {src ? (
        <Image source={src} style={{ width: "100%", height: "100%" }} />
      ) : (
        <User
          width={avatarSize * 0.5}
          height={avatarSize * 0.5}
          color="white"
        />
      )}
    </View>
  );
}
