import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";

const RootLayout = () => {
  const myTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: "white",
    },
  };

  return (
    <ThemeProvider value={myTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </ThemeProvider>
  );
};
export default RootLayout;
