import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: {
      ivory: "#FAF8F4", offwhite: "#F4F7FB", electric: "#1769FF", aqua: "#12BFEA", ink: "#08152B", navy: "#08152B", line: "#E8E6E1", mute: "#6B675F", lav: "#EEE8FF",
      brand: { cyan: "#75C9D9", sky: "#3E9FD7", ocean: "#2A86CF", royal: "#1C6FC2", deep: "#0443AB" },
    },
    fontFamily: { display: ["Manrope Variable", "system-ui", "sans-serif"], sans: ["Inter Variable", "system-ui", "sans-serif"] },
    fontSize: { display: ["clamp(2.6rem,5.6vw,5.4rem)", { lineHeight: "0.98", letterSpacing: "-0.045em" }] },
    backgroundImage: { brand: "linear-gradient(135deg,#75C9D9 0%,#3E9FD7 35%,#1C6FC2 70%,#0443AB 100%)" },
    borderRadius: { pill: "999px", card: "22px" },
    transitionDuration: { micro: "200ms", card: "300ms" },
  } },
} satisfies Config;
