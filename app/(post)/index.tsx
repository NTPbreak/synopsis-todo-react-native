import Card from "@/components/ui/Card";
import React from "react";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Card variant="outline">
        <Text>Salut bro</Text>
      </Card>
    </View>
  );
}
