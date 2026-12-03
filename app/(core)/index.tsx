import { router } from "expo-router";
import { useEffect, useRef } from "react";

const HOME = "/(core)/(drawer)/(tabs)/home";

export default function Index() {
  // Expo Router's <Redirect> re-fires its replace on every render while it
  // stays mounted. Index re-renders while the session cascade settles after
  // login (user, isAuthenticated, session, onboarding flags), so each render
  // fired another navigation dispatch, chaining navigation state updates
  // through the container's sync store into
  // "Maximum update depth exceeded". Navigate once instead.
  const navigatedRef = useRef(false);

  useEffect(() => {
    if (navigatedRef.current) return;
    navigatedRef.current = true;
    router.replace(HOME as any);
  }, []);

  return null;
}
