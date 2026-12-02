import { getAuthSession } from "@/services/authService";
import { authStyles } from "@/styles/authStyles";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const [checking, setChecking] = useState(true);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const session = await getAuthSession();
        if (isMounted) {
          setHasSession(Boolean(session?.token));
        }
      } catch {
        // Silently fail - jika error, default ke login
        if (isMounted) {
          setHasSession(false);
        }
      } finally {
        if (isMounted) {
          setChecking(false);
        }
      }
    };

    checkSession();

    return () => {
      isMounted = false;
    };
  }, []);

  if (checking) {
    return (
      <View style={authStyles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return <Redirect href={hasSession ? "/home" : "/login"} />;
}
