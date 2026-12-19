// The browser bar color for each theme, matching --background in
// styles/globals.css.
export const BAR_COLOR = { light: "#fafaf9", dark: "#0c0a09" } as const;

// Sets the theme-color meta from the stored pick before first paint, the same
// key next-themes uses. Without it the bar stays light until hydration.
export const THEME_COLOR_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.querySelector('meta[name="theme-color"]').content="${BAR_COLOR.dark}"}catch(e){}})()`;
