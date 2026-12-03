import { Stack } from "expo-router";
import { useCurrentTheme } from "@/context/CentralTheme";

export default function ModalsLayout() {
  const theme = useCurrentTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: "modal",
        statusBarStyle: theme.statusBarStyle,
      }}
    />
  );
}
