import { createContext, useContext, useEffect, useState } from "react";

const SiteContext = createContext({
  lang: "en",
  setLang: () => {},
  theme: "light",
  toggleTheme: () => {},
});

export function SiteProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem("jjf_lang") || "en",
  );
  const [theme, setTheme] = useState(
    () => localStorage.getItem("jjf_theme") || "light",
  );

  useEffect(() => {
    localStorage.setItem("jjf_lang", lang);
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("jjf_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <SiteContext.Provider value={{ lang, setLang, theme, toggleTheme }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
