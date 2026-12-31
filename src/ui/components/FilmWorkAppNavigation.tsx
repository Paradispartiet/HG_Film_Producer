import { useEffect, useState, type ReactNode } from "react";
import { FILMWORK_PLATFORM_COPY } from "../../core/filmWorkPlatformCopy.js";
import { FILM_KNOWLEDGE_OVERLAYS_COPY } from "../../core/filmKnowledgeOverlaysCopy.js";
import type { FilmverketRoute, FilmverketSection } from "../../core/filmverketRoutes.js";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage.js";
import { useFilmWorkLanguage } from "../filmWorkLanguage.js";

type MainSection = "home" | "producer" | "director" | "school" | "atlas";

const mainSections: readonly { id: MainSection; path: string }[] = [
  { id: "home", path: "M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z" },
  { id: "producer", path: "M3 9h18v12H3z M3 9l-1-5 18-3 1 5z M7 3.2l4 4.5 M14 2l4 4.5" },
  { id: "director", path: "M3 7h18v10H3z M8 7v10 M16 7v10 M10 10l4 2-4 2z" },
  { id: "school", path: "M12 5c-3-2-7-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 1z M12 5v15" },
  { id: "atlas", path: "M3 4l6-2 6 2 6-2v18l-6 2-6-2-6 2z M9 2v18 M15 4v18" },
];

function NavigationIcon({ path }: { readonly path: string }) {
  return (
    <svg className="filmwork-app-tab-glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

const shortLabels: Record<FilmWorkLanguage, Record<MainSection | "more", string>> = {
  nb: { home: "Hjem", producer: "Producer", director: "Director", school: "School", atlas: "Atlas", more: "Mer" },
  en: { home: "Home", producer: "Producer", director: "Director", school: "School", atlas: "Atlas", more: "More" },
  fr: { home: "Accueil", producer: "Producer", director: "Director", school: "School", atlas: "Atlas", more: "Plus" },
  pt: { home: "Início", producer: "Producer", director: "Director", school: "School", atlas: "Atlas", more: "Mais" },
};

/** Single navigation for all FilmWork screens. Content modules remain independent. */
export function FilmWorkAppNavigation({
  route,
  navigate,
  children,
}: {
  readonly children: ReactNode;
  readonly route: FilmverketRoute;
  readonly navigate: (route: FilmverketRoute) => void;
}) {
  const [language, setLanguage] = useFilmWorkLanguage();
  const [moreOpen, setMoreOpen] = useState(false);
  const copy = FILMWORK_PLATFORM_COPY[language];
  const secondarySections: readonly FilmverketSection[] = ["history", "research"];

  useEffect(() => { setMoreOpen(false); }, [route.section]);

  function open(section: FilmverketSection) {
    setMoreOpen(false);
    navigate({ section });
  }

  return (
    <>
      <header className="filmwork-app-topbar">
        <button className="filmwork-app-logo" onClick={() => open("home")} aria-label={copy.navLabels.home} type="button">
          <span aria-hidden="true">FW</span>
          <strong>{copy.suiteName}</strong>
        </button>
        <span className="filmwork-app-current">{copy.navLabels[route.section]}</span>
        <label className="filmwork-app-language">
          <span className="filmwork-visually-hidden">Language / Språk</span>
          <select
            aria-label="Language / Språk"
            onChange={(event) => setLanguage(event.target.value as FilmWorkLanguage)}
            value={language}
          >
            <option value="nb">NO</option>
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="pt">PT</option>
          </select>
        </label>
      </header>
      <div className="filmwork-app-content">{children}</div>
      <footer className="filmwork-app-footer">
        <nav className="filmwork-app-navigation" aria-label={copy.navAria}>
          {mainSections.map(({ id, path }) => (
            <button
              aria-current={route.section === id ? "page" : undefined}
              className={route.section === id ? "filmwork-app-tab is-active" : "filmwork-app-tab"}
              key={id}
              onClick={() => open(id)}
              type="button"
            >
              <NavigationIcon path={path} />
              <span>{shortLabels[language][id]}</span>
            </button>
          ))}
          <div className="filmwork-app-more">
            <button
              aria-expanded={moreOpen}
              aria-haspopup="true"
              aria-current={secondarySections.includes(route.section) ? "page" : undefined}
              className={secondarySections.includes(route.section) ? "filmwork-app-tab is-active" : "filmwork-app-tab"}
              onClick={() => setMoreOpen((current) => !current)}
              type="button"
            >
              <NavigationIcon path="M4 12h1 M11.5 12h1 M19 12h1" />
              <span>{shortLabels[language].more}</span>
            </button>
            {moreOpen && (
              <div className="filmwork-app-more-menu">
                {secondarySections.map((section) => (
                  <button key={section} onClick={() => open(section)} type="button">
                    {copy.navLabels[section]}
                  </button>
                ))}
                <button onClick={() => {
                  setMoreOpen(false);
                  window.dispatchEvent(new Event("filmwork-open-craft-library"));
                }} type="button">
                  {FILM_KNOWLEDGE_OVERLAYS_COPY[language].craft.triggerTitle}
                </button>
              </div>
            )}
          </div>
        </nav>
      </footer>
    </>
  );
}
