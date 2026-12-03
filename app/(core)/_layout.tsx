import { Stack } from "expo-router";
import { View, StyleSheet } from "react-native";
import { useCurrentTheme } from "@/context/CentralTheme";

export default function AppLayout() {
  const theme = useCurrentTheme();
  const screenOptions = {
    headerShown: false,
    statusBarStyle: theme.statusBarStyle,
  };

  return (
    <View style={styles.container}>
      <Stack screenOptions={screenOptions} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
