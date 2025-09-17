import { useTheme } from "@/constants/themeColor";
import { Stack } from "expo-router";

export default function RootLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="[id]" options={{ title: "Posts" }} />
      <Stack.Screen name="addPost" options={{ title: "Ajouter un post" }} />
    </Stack>
  );
}
