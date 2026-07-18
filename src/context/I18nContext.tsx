import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "Français" | "English" | "العربية";

type Dict = Record<string, string>;

const translations: Record<Language, Dict> = {
  Français: {
    "nav.operations": "Opérations",
    "nav.system": "Système",
    "nav.dashboard": "Dashboard",
    "nav.students": "Étudiants",
    "nav.teachers": "Enseignants",
    "nav.classrooms": "Salles",
    "nav.classes": "Classes",
    "nav.schedule": "Emploi du temps",
    "nav.payments": "Paiements",
    "nav.notifications": "Notifications",
    "nav.settings": "Paramètres",
    "top.center": "Centre",
    "top.profile": "Mon profil",
    "top.organization": "Organisation",
    "top.appearance": "Apparence",
    "top.language": "Langue & Région",
    "top.logout": "Se déconnecter",
    "top.admin": "Administrateur",
    "common.save": "Enregistrer",
    "common.cancel": "Annuler",
    "common.edit": "Modifier",
    "common.delete": "Supprimer",
    "common.add": "Ajouter",
    "settings.language": "Langue",
    "settings.language.hint": "La préférence est appliquée immédiatement à l'interface.",
    "schedule.variant.normal": "Normal",
    "schedule.variant.ramadan": "Ramadan",
    "schedule.variant.vacances": "Vacances",
    "schedule.variant.label": "Type d'horaire",
    "schedule.variant.all": "Tous les horaires",
  },
  English: {
    "nav.operations": "Operations",
    "nav.system": "System",
    "nav.dashboard": "Dashboard",
    "nav.students": "Students",
    "nav.teachers": "Teachers",
    "nav.classrooms": "Rooms",
    "nav.classes": "Classes",
    "nav.schedule": "Schedule",
    "nav.payments": "Payments",
    "nav.notifications": "Notifications",
    "nav.settings": "Settings",
    "top.center": "Center",
    "top.profile": "My profile",
    "top.organization": "Organization",
    "top.appearance": "Appearance",
    "top.language": "Language & Region",
    "top.logout": "Sign out",
    "top.admin": "Administrator",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.add": "Add",
    "settings.language": "Language",
    "settings.language.hint": "Your choice is applied to the interface immediately.",
    "schedule.variant.normal": "Normal",
    "schedule.variant.ramadan": "Ramadan",
    "schedule.variant.vacances": "Holidays",
    "schedule.variant.label": "Schedule type",
    "schedule.variant.all": "All schedules",
  },
  العربية: {
    "nav.operations": "العمليات",
    "nav.system": "النظام",
    "nav.dashboard": "لوحة القيادة",
    "nav.students": "الطلاب",
    "nav.teachers": "الأساتذة",
    "nav.classrooms": "القاعات",
    "nav.classes": "الأقسام",
    "nav.schedule": "الجدول الزمني",
    "nav.payments": "المدفوعات",
    "nav.notifications": "الإشعارات",
    "nav.settings": "الإعدادات",
    "top.center": "المركز",
    "top.profile": "ملفي",
    "top.organization": "المؤسسة",
    "top.appearance": "المظهر",
    "top.language": "اللغة والمنطقة",
    "top.logout": "تسجيل الخروج",
    "top.admin": "مدير",
    "common.save": "حفظ",
    "common.cancel": "إلغاء",
    "common.edit": "تعديل",
    "common.delete": "حذف",
    "common.add": "إضافة",
    "settings.language": "اللغة",
    "settings.language.hint": "يتم تطبيق تفضيلك فورًا على الواجهة.",
    "schedule.variant.normal": "عادي",
    "schedule.variant.ramadan": "رمضان",
    "schedule.variant.vacances": "العطلات",
    "schedule.variant.label": "نوع الجدول",
    "schedule.variant.all": "كل الجداول",
  },
};

const localeMap: Record<Language, { code: string; dir: "ltr" | "rtl" }> = {
  Français: { code: "fr", dir: "ltr" },
  English: { code: "en", dir: "ltr" },
  العربية: { code: "ar", dir: "rtl" },
};

interface I18nContextValue {
  language: Language;
  setLanguage: (l: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "Français";
    const stored = window.localStorage.getItem("language") as Language | null;
    return stored && translations[stored] ? stored : "Français";
  });

  useEffect(() => {
    const { code, dir } = localeMap[language];
    document.documentElement.lang = code;
    document.documentElement.dir = dir;
  }, [language]);

  const setLanguage = (l: Language) => {
    setLanguageState(l);
    try {
      window.localStorage.setItem("language", l);
    } catch {}
  };

  const t = (key: string) => translations[language][key] ?? translations.Français[key] ?? key;

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, dir: localeMap[language].dir }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};
