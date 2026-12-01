let currentPath = "";

/**
 * The active route path, written by <CurrentRouteTracker /> in the root
 * layout on every navigation commit.
 *
 * Module-level state (not a hook) so the axios interceptors in
 * `lib/api/config.ts` can read it synchronously: they run outside React and
 * must know whether the login screen is already in front before redirecting.
 */
export function setCurrentRoutePath(path: string) {
  currentPath = path;
}

export function getCurrentRoutePath(): string {
  return currentPath;
}
