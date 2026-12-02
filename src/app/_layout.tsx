import { getAuthSession } from "@/services/authService";
import { Stack, router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  const [checking, setChecking] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    getAuthSession()
      .then((session) => {
        setIsLoggedIn(Boolean(session?.token));
      })
      .catch(() => {
        setIsLoggedIn(false);
      })
      .finally(() => {
        setChecking(false);
      });
  }, []);

  useEffect(() => {
    if (checking) return;
    if (isLoggedIn) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/login");
    }
  }, [checking, isLoggedIn]);

  // Tampilkan loading spinner saat cek sesi
  if (checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F8FAFF" }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <>
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
      </Stack>
      <Toast />
    </>
  );
}
