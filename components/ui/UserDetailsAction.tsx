import { router } from "expo-router";
import { ChevronRight, X } from "lucide-react-native";
import React from "react";
import { View } from "react-native";
import Button from "./Button";
import UserDetails from "./UserDetails";

interface UserDetailsActionsProperties {
  name: string;
  email: string;
  numero: string;
}

export default function UserDetailsActions({
  name,
  email,
  numero,
}: UserDetailsActionsProperties) {
  const sizeIcon = 20;
  return (
    <UserDetails
      name={name}
      email={email}
      numero={numero}
      style={{
        flexDirection: "row",
        marginTop: 10,
        justifyContent: "space-between",
      }}
    >
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Button
          style={{
            paddingVertical: 10,
            paddingHorizontal: 10,
            width: "auto",
          }}
        >
          <X color={"white"} width={sizeIcon} height={sizeIcon} />
        </Button>
        <Button
          onPress={() => {
            //@ts-ignore
            router.push("/(post)");
          }}
          variant="dark"
          style={{
            paddingVertical: 4,
            paddingHorizontal: 10,
            width: "auto",
            height: "auto",
          }}
        >
          <ChevronRight color={"white"} width={sizeIcon} height={sizeIcon} />
        </Button>
      </View>
    </UserDetails>
  );
}
