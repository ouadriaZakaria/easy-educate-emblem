import { useState, useEffect } from "react";
import { Shell } from "@/components/layout/shell";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { useSearch } from "@/lib/wouter-compat";

export default function Settings() {
  const { orgSettings, updateOrgSettings } = useApp();
  const { toast } = useToast();
  const search = useSearch();

  // Tab from URL query param
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(search || window.location.search);
    return params.get("tab") || "general";
  });

  // Sync tab when URL changes
  useEffect(() => {
    const params = new URLSearchParams(search || window.location.search);
    const tab = params.get("tab");
    if (tab) setActiveTab(tab);
  }, [search]);

  // ── Dark mode ──────────────────────────────────────────────
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // ── Language ────────────────────────────────────────────────
  const [language, setLanguage] = useState(
    () => localStorage.getItem("language") || "Français"
  );

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
    toast({ title: "Langue mise à jour", description: `Langue sélectionnée: ${lang}` });
  };

  // ── Org / branding form ────────────────────────────────────
  const [formData, setFormData] = useState({
    name: orgSettings.name,
    shortName: orgSettings.shortName,
    primaryColor: orgSettings.primaryColor,
    logoUrl: orgSettings.logoUrl || "",
  });

  const handleSaveOrg = () => {
    updateOrgSettings({
      name: formData.name,
      shortName: formData.shortName,
      primaryColor: formData.primaryColor,
      logoUrl: formData.logoUrl || null,
    });
    toast({ title: "Paramètres enregistrés" });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, logoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ── General form ───────────────────────────────────────────
  const [generalData, setGeneralData] = useState({
    phone: "0550 00 00 00",
    email: "contact@eduops.dz",
    address: "Alger Centre",
  });

  const tabs = [
    { id: "general", label: "Général" },
    { id: "organisation", label: "Organisation" },
    { id: "notifications", label: "Notifications" },
    { id: "apparence", label: "Apparence" },
    { id: "langue", label: "Langue" },
    { id: "region", label: "Région" },
    { id: "impression", label: "Impression" },
  ];

  return (
    <Shell>
      <div className="max-w-5xl mx-auto py-8 flex gap-8">
        {/* Sidebar Tabs */}
        <div className="w-56 shrink-0 space-y-0.5">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">Paramètres</h1>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm p-8 min-h-[500px]">

          {/* ── GÉNÉRAL ── */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Général</h2>
              <div className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Nom du centre</label>
                  <input
                    className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Nom court (affiché dans la barre latérale)</label>
                  <input
                    className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    value={formData.shortName}
                    onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Téléphone de contact</label>
                  <input
                    className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    value={generalData.phone}
                    onChange={(e) => setGeneralData({ ...generalData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Email de contact</label>
                  <input
                    type="email"
                    className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    value={generalData.email}
                    onChange={(e) => setGeneralData({ ...generalData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Adresse</label>
                  <input
                    className="w-full border border-slate-200 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    value={generalData.address}
                    onChange={(e) => setGeneralData({ ...generalData, address: e.target.value })}
                  />
                </div>
                <button
                  onClick={handleSaveOrg}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {/* ── ORGANISATION ── */}
          {activeTab === "organisation" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">
                Organisation &amp; Branding
              </h2>
              <div className="space-y-6 max-w-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Logo du centre</label>
                  <div className="flex items-center gap-4 mt-2">
                    {formData.logoUrl ? (
                      <img
                        src={formData.logoUrl}
                        alt="Logo"
                        className="w-16 h-16 object-contain border rounded-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-slate-100 flex items-center justify-center border rounded-lg text-xs text-slate-400">
                        Vide
                      </div>
                    )}
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="text-sm"
                      />
                      {formData.logoUrl && (
                        <button
                          className="mt-1 text-xs text-red-500 hover:underline block"
                          onClick={() => setFormData({ ...formData, logoUrl: "" })}
                        >
                          Supprimer le logo
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">
                    Couleur principale de la barre latérale
                  </label>
                  <p className="text-xs text-slate-500">
                    Modifie la couleur de fond de la barre de navigation.
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <input
                      type="color"
                      value={formData.primaryColor}
                      onChange={(e) =>
                        setFormData({ ...formData, primaryColor: e.target.value })
                      }
                      className="h-10 w-14 rounded-md cursor-pointer border border-slate-200"
                    />
                    <span className="text-sm font-mono text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded">
                      {formData.primaryColor}
                    </span>
                    <button
                      className="text-xs text-slate-500 hover:text-slate-800 underline"
                      onClick={() =>
                        setFormData({ ...formData, primaryColor: "#1e293b" })
                      }
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleSaveOrg}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Enregistrer le branding
                </button>
              </div>
            </div>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Notifications</h2>
              <div className="space-y-4">
                {[
                  { label: "Rappel de paiement", options: ["7j avant", "5j avant", "3j avant", "1j avant"] },
                  { label: "Expiration de forfait", options: ["7j avant", "3j avant", "1j avant"] },
                  { label: "Rappel d'examen", options: ["3j avant", "2j avant", "1j avant"] },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-slate-100"
                  >
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                      <span className="text-sm font-medium text-slate-700">{item.label}</span>
                    </label>
                    <select className="border border-slate-200 rounded-md px-2 py-1 text-sm bg-white">
                      {item.options.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                ))}
                {[
                  "Rappel d'anniversaire (enseignant)",
                  "Rappel d'anniversaire (étudiant)",
                ].map((label, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-slate-100"
                  >
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                      <span className="text-sm font-medium text-slate-700">{label}</span>
                    </label>
                  </div>
                ))}
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                    <span className="text-sm font-medium text-slate-700">
                      Alerte de présence (taux insuffisant)
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-500">Taux &lt;</span>
                    <input
                      type="number"
                      defaultValue={60}
                      className="w-16 border border-slate-200 rounded-md p-1 text-sm text-right"
                    />
                    <span className="text-sm text-slate-500">%</span>
                  </div>
                </div>
                <button
                  onClick={() =>
                    toast({ title: "Préférences de notifications enregistrées" })
                  }
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {/* ── APPARENCE ── */}
          {activeTab === "apparence" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Apparence</h2>
              <div className="space-y-6 max-w-sm">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-700">Thème de l'interface</label>
                  <div className="flex gap-3">
                    {(["light", "dark"] as const).map((t) => (
                      <label
                        key={t}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 cursor-pointer transition-colors ${
                          theme === t
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="theme"
                          value={t}
                          checked={theme === t}
                          onChange={() => setTheme(t)}
                          className="sr-only"
                        />
                        <span className="text-base">{t === "light" ? "☀️" : "🌙"}</span>
                        <span className="text-sm font-medium">
                          {t === "light" ? "Clair" : "Sombre"}
                        </span>
                      </label>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">
                    Le thème est sauvegardé automatiquement dans votre navigateur.
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-blue-600"
                      onChange={(e) => {
                        if (e.target.checked) document.body.classList.add("compact");
                        else document.body.classList.remove("compact");
                      }}
                    />
                    <span className="text-sm font-medium text-slate-700">Mode compact</span>
                  </label>
                  <p className="text-xs text-slate-500 pl-7">
                    Réduit l'espacement dans les listes et tableaux.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ── LANGUE ── */}
          {activeTab === "langue" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Langue</h2>
              <div className="space-y-4 max-w-sm">
                <label className="text-sm font-medium text-slate-700">Langue de l'interface</label>
                <div className="space-y-2">
                  {[
                    { code: "العربية", label: "العربية", flag: "🇩🇿" },
                    { code: "Français", label: "Français", flag: "🇫🇷" },
                    { code: "English", label: "English", flag: "🇬🇧" },
                  ].map((lang) => (
                    <label
                      key={lang.code}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 cursor-pointer transition-colors ${
                        language === lang.code
                          ? "border-blue-600 bg-blue-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="lang"
                        value={lang.code}
                        checked={language === lang.code}
                        onChange={() => handleLanguageChange(lang.code)}
                        className="sr-only"
                      />
                      <span className="text-lg">{lang.flag}</span>
                      <span className="text-sm font-medium text-slate-700">{lang.label}</span>
                      {language === lang.code && (
                        <span className="ml-auto text-blue-600 text-xs font-semibold">Actif</span>
                      )}
                    </label>
                  ))}
                </div>
                <div className="p-3 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-100">
                  La traduction complète de l'interface sera disponible dans la prochaine version. La
                  préférence est sauvegardée.
                </div>
              </div>
            </div>
          )}

          {/* ── RÉGION ── */}
          {activeTab === "region" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Région</h2>
              <div className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Devise</label>
                  <select className="w-full border border-slate-200 rounded-md p-2 text-sm bg-white">
                    <option>DZD — Dinar Algérien</option>
                    <option>EUR — Euro</option>
                    <option>USD — Dollar Américain</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Format de date</label>
                  <select className="w-full border border-slate-200 rounded-md p-2 text-sm bg-white">
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Format de l'heure</label>
                  <select className="w-full border border-slate-200 rounded-md p-2 text-sm bg-white">
                    <option>24h</option>
                    <option>12h (AM/PM)</option>
                  </select>
                </div>
                <button
                  onClick={() =>
                    toast({ title: "Préférences régionales enregistrées" })
                  }
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {/* ── IMPRESSION ── */}
          {activeTab === "impression" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b pb-4">Impression</h2>
              <div className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Format de papier</label>
                  <select className="w-full border border-slate-200 rounded-md p-2 text-sm bg-white">
                    <option>A4</option>
                    <option>Letter</option>
                  </select>
                </div>
                <div className="space-y-3 pt-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                    <span className="text-sm text-slate-700">Afficher l'en-tête sur les impressions</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                    <span className="text-sm text-slate-700">Afficher le logo sur les impressions</span>
                  </label>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Pied de page</label>
                  <textarea
                    className="w-full border border-slate-200 rounded-md p-2 text-sm"
                    rows={3}
                    defaultValue="Merci de votre confiance. Pour toute information, contactez-nous au 0550 00 00 00."
                  />
                </div>
                <button
                  onClick={() =>
                    toast({ title: "Préférences d'impression enregistrées" })
                  }
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
