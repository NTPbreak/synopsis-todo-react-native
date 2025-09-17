import React, { ReactNode } from "react";
import { StyleProp, View, ViewProps, ViewStyle } from "react-native";
import Avatar from "./Avatar";
import Text from "./Text";

interface UserDetailsProperties extends ViewProps {
  name: string;
  email: string;
  numero: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function UserDetails({
  name,
  email,
  numero,
  children,
  style,
  ...props
}: UserDetailsProperties) {
  return (
    <View style={style} {...props}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Avatar circle={true} size="md" />
        <View style={{ marginLeft: 8 }}>
          <Text variant="body" style={{ fontWeight: "bold" }}>
            {name}
          </Text>
          <Text variant="caption">{email}</Text>
          <Text variant="caption">{numero}</Text>
        </View>
      </View>

      {children && <View style={{ marginTop: 8 }}>{children}</View>}
    </View>
  );
}
