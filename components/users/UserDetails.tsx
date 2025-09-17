import React, { ReactNode } from "react";
import { StyleProp, View, ViewProps, ViewStyle } from "react-native";
import Avatar from "../ui/Avatar";
import Text from "../ui/Text";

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
      <View className="flex flex-row justify-between items-center">
        <Avatar circle={true} size="md" />
        <View className="ml-3">
          <Text variant="body" className="font-bold">
            {name}
          </Text>
          <Text variant="caption">{email}</Text>
          <Text variant="caption">{numero}</Text>
        </View>
      </View>

      {children && <View>{children}</View>}
    </View>
  );
}
