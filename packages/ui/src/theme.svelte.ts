/**
 * The app-wide theme: light, dark or auto (follows the OS). It puts the `dark` class on <html>, which every
 * Tailwind `dark:` style keys off. One per app: call `initTheme("<app>.theme")` once at start-up (before mount, so
 * the first paint is right); `ThemeToggle` and `isDark()` read it. `isDark()` is reactive, OS changes included.
 */
export type ThemeChoice = "light" | "dark" | "system";

let key = "bimmerz.theme";
const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

export const theme = $state<{ choice: ThemeChoice; systemDark: boolean }>({ choice: "system", systemDark: mq?.matches ?? false });

mq?.addEventListener("change", (e) => {
  theme.systemDark = e.matches;
  apply();
});

/** Read the saved choice (under `storageKey`) and apply it. */
export function initTheme(storageKey = key): void {
  key = storageKey;
  try {
    const v = localStorage.getItem(key);
    if (v === "light" || v === "dark" || v === "system") theme.choice = v;
  } catch {
    /* no storage */
  }
  apply();
}

export function isDark(): boolean {
  return theme.choice === "dark" || (theme.choice === "system" && theme.systemDark);
}

function apply(): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", isDark());
}

export function setTheme(choice: ThemeChoice): void {
  theme.choice = choice;
  try {
    localStorage.setItem(key, choice);
  } catch {
    /* no storage */
  }
  apply();
}

/** light → dark → auto → light (the header button). */
export function cycleTheme(): void {
  const order: ThemeChoice[] = ["light", "dark", "system"];
  setTheme(order[(order.indexOf(theme.choice) + 1) % order.length]!);
}
