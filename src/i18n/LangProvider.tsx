import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LangContext, initialLang, saveLang, tr, ui, type Lang } from "./lang";

const titles: Record<Lang, string> = {
  en: "Lý Trí Khải | Computer Science Engineer",
  vi: "Lý Trí Khải | Kỹ sư Khoa học máy tính",
};

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = titles[lang];
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang: (next: Lang) => {
        saveLang(next);
        setLangState(next);
      },
      t: (key: keyof typeof ui) => ui[key][lang],
      tx: (text: Parameters<typeof tr>[0]) => tr(text, lang),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
