import { createContext, useContext, useEffect, useState } from "react";

const SiteContext = createContext({
  lang: "en",
  setLang: () => {},
  theme: "light",
  toggleTheme: () => {},
});

export function SiteProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("jjf_lang");
    const savedTheme = localStorage.getItem("jjf_theme");
    if (savedLang === "en" || savedLang === "hi") setLang(savedLang);
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("jjf_lang", lang);
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("jjf_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme, hydrated]);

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
