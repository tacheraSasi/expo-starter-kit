import { Stack } from "expo-router";
import { useCurrentTheme } from "@/context/CentralTheme";

export default function FormSheetsLayout() {
  const theme = useCurrentTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        presentation: "formSheet",
        statusBarStyle: theme.statusBarStyle,
      }}
    />
  );
}
