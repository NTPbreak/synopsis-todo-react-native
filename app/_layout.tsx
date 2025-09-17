import { ThemeProvider } from "@/constants/themeColor";
import { Stack } from "expo-router";
import "../global.css";
export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="(home)" options={{ headerShown: false }} />
        <Stack.Screen name="(post)" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
