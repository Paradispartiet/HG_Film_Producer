import { getNorwegianCanonChapterStudies } from "../../core/norwegianCanonHistoryStudies";
import { useMemo, useRef, useState } from "react";

import {
  filmHistoryBookChapters,
  filmHistoryBookParts,
  getFilmHistoryBookChapter,
} from "../../core/filmHistoryBook";
import type { FilmScenarioSeed } from "../data/filmScenarios";
import { findFilmStudyCandidateForReference } from "../data/filmStudyCandidates";

export function FilmHistoryBook({
  onOpenFilm,
  onOpenStudyCandidate,
  scenarios,
}: {
  readonly onOpenFilm: (scenario: FilmScenarioSeed) => void;
  readonly onOpenStudyCandidate?: (slug: string) => void;
  readonly scenarios: readonly FilmScenarioSeed[];
}) {
  const [activeChapterId, setActiveChapterId] = useState("motion-before-cinema");
  const readerRef = useRef<HTMLElement | null>(null);
  const openChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    // A chapter selection must reveal the reader, especially when all 30
    // chapter links appear above it on phones and tablets.
    readerRef.current?.scrollIntoView({ block: "start", behavior: "auto" });
  };
  const activeChapter = getFilmHistoryBookChapter(activeChapterId) ?? filmHistoryBookChapters[0];
  const fullChapterCount = filmHistoryBookChapters.filter((chapter) => chapter.status === "full").length;

  const filmLookup = useMemo(() => new Map(
    scenarios.map((scenario) => [`${scenario.film.title}::${scenario.film.year}`, scenario] as const),
  ), [scenarios]);
  const scenarioLookup = useMemo(() => new Map(scenarios.map((scenario) => [scenario.id, scenario] as const)), [scenarios]);

  if (!activeChapter) return null;

  const norwegianStudies = getNorwegianCanonChapterStudies(activeChapter.number, scenarios);
  const sourceLookup = new Map(activeChapter.sources.map((source) => [source.id, source] as const));

  return (
    <main className="filmverket-page film-history-book-page">
      <section className="film-history-book-hero">
        <div>
          <span className="filmverket-kicker">The FilmWork textbook</span>
          <h1>Film History</h1>
          <p>A global history of cinema as form, technology, industry, institution and culture. The book is built from a thirty-chapter canonical structure and connects historical argument directly to films in Film Atlas.</p>
        </div>
        <aside>
          <span><strong>6</strong> parts</span>
          <span><strong>30</strong> chapters</span>
          <span><strong>{fullChapterCount}</strong> full chapter</span>
          <span><strong>{scenarios.length}</strong> Atlas films</span>
        </aside>
      </section>

      <section className="film-history-book-layout">
        <nav className="film-history-book-toc" aria-label="Film History chapters">
          <div className="film-history-book-toc-heading">
            <span className="filmverket-card-kicker">Contents</span>
            <strong>Film History</strong>
          </div>
          {filmHistoryBookParts.map((part) => (
            <section className="film-history-book-part" key={part.id}>
              <header>
                <span>Part {part.number}</span>
                <strong>{part.title}</strong>
                <small>{part.period}</small>
              </header>
              <div>
                {part.chapters.map((chapter) => (
                  <button
                    className={chapter.id === activeChapter.id ? "film-history-book-chapter-link film-history-book-chapter-link--active" : "film-history-book-chapter-link"}
                    key={chapter.id}
                    onClick={() => openChapter(chapter.id)}
                    type="button"
                  >
                    <span>{String(chapter.number).padStart(2, "0")}</span>
                    <strong>{chapter.title}</strong>
                    <small>{chapter.status === "full" ? "Full chapter" : chapter.status === "draft" ? "Working draft" : "Canonical outline"}</small>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </nav>

        <article className="film-history-book-reader" ref={readerRef}>
          <header className="film-history-book-chapter-hero">
            <span className="film-history-book-chapter-number">Chapter {String(activeChapter.number).padStart(2, "0")}</span>
            <div>
              <span className="filmverket-kicker">{activeChapter.period}</span>
              <h2>{activeChapter.title}</h2>
              <p>{activeChapter.summary}</p>
            </div>
            <strong className={activeChapter.status === "full" ? "film-history-book-status film-history-book-status--full" : "film-history-book-status"}>
              {activeChapter.status === "full" ? "Full chapter" : activeChapter.status === "draft" ? "Working draft" : "Canonical outline"}
            </strong>
          </header>

          <section className="film-history-learning-objectives">
            <div><span className="filmverket-card-kicker">Learning objectives</span><h3>After this chapter</h3></div>
            <ol>{activeChapter.learningObjectives.map((objective) => <li key={objective}>{objective}</li>)}</ol>
          </section>

          {activeChapter.status !== "outline" ? (
            <>
              {activeChapter.status === "draft" && (
                <section className="film-history-outline-note" aria-label="Working draft status">
                  <h3>Chapter in editorial development</h3>
                  <p>This sourced chapter draft can be read and used for comparison, but does not yet satisfy the full-text and independent editorial-review gates. Film sources and research boundaries remain visible.</p>
                </section>
              )}
              <div className="film-history-book-prose">
                {activeChapter.sections.map((section) => (
                  <section id={`history-${section.id}`} key={section.id}>
                    <h3>{section.title}</h3>
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    <small>
                      Sources:{" "}
                      {section.sourceIds.map((sourceId, index) => {
                        const source = sourceLookup.get(sourceId);
                        if (!source) return null;
                        return (
                          <span key={sourceId}>
                            {index > 0 ? " · " : ""}
                            <a href={source.url} rel="noreferrer" target="_blank">{source.publisher}</a>
                          </span>
                        );
                      })}
                    </small>
                  </section>
                ))}
              </div>

              {activeChapter.filmReferences.length > 0 && (
                <section className="film-history-atlas-links">
                  <div><span className="filmverket-card-kicker">Film Atlas audit</span><h3>Study the films — and see which Production Cases are still missing</h3></div>
                  <div>
                    {activeChapter.filmReferences.map((reference) => {
                      const scenario = reference.atlasScenarioId
                        ? scenarioLookup.get(reference.atlasScenarioId)
                        : filmLookup.get(`${reference.title}::${reference.year}`);
                      const studyCandidate = !scenario ? findFilmStudyCandidateForReference(activeChapter.number, reference.title, reference.year) : undefined;
                      const roleLabel = reference.role === "anchor_film" ? "Anchor Film" : reference.role === "comparative_film" ? "Comparative Film" : "Historical Object";
                      const atlasLabel = reference.atlasDecision === "use_existing_atlas_case" ? "Existing Atlas case" : `${reference.atlasDecision} Atlas gap`;
                      return (
                        <article key={`${reference.title}-${reference.year}`}>
                          <span>{reference.year} · {roleLabel} · {atlasLabel}</span>
                          <strong>{reference.title}</strong>
                          <p>{reference.note}</p>
                          {scenario ? <button onClick={() => onOpenFilm(scenario)} type="button">Open Film Atlas analysis →</button> : <small>No standalone Production Case is linked yet.</small>}
                          {studyCandidate && onOpenStudyCandidate && <button className="film-study-book-candidate-link" data-candidate-id={studyCandidate.candidateId} type="button" onClick={() => onOpenStudyCandidate(studyCandidate.routeSlug)}>Open candidate article &amp; workshop →</button>}
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {norwegianStudies.length > 0 && (
                <section className="film-history-atlas-links" aria-label="Norwegian cinema comparative studies">
                  <div><span className="filmverket-card-kicker">Norwegian film canon</span><h3>Norwegian cinema — comparative studies</h3><p>Film-specific study guides connect Norwegian films to this chapter's themes. Retrospective and cross-national comparisons do not change the chapter's historical scope.</p></div>
                  <div>
                    {norwegianStudies.map((study) => {
                      const scenario = study.scenario;
                      return (
                        <article key={study.scenarioId}>
                          <span>{study.year} · Comparative study</span>
                          <strong>{study.title}</strong>
                          <p>{study.note}</p>
                          {scenario ? <button onClick={() => onOpenFilm(scenario)} type="button">Open Film Atlas analysis →</button> : <small>Atlas case not resolved.</small>}
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {activeChapter.historicalObjects.length > 0 && (
                <section className="film-history-key-terms">
                  <div><span className="filmverket-card-kicker">Historical objects</span><h3>Essential context, deliberately not Production Cases</h3></div>
                  <div>{activeChapter.historicalObjects.map((item) => <span key={item.label}>{item.label}</span>)}</div>
                </section>
              )}

              <section className="film-history-key-terms">
                <div><span className="filmverket-card-kicker">Key terms</span><h3>Vocabulary</h3></div>
                <div>{activeChapter.keyTerms.map((term) => <span key={term}>{term}</span>)}</div>
              </section>

              <section className="film-history-sources">
                <div><span className="filmverket-card-kicker">Research basis</span><h3>Sources for this chapter</h3></div>
                <ol>{activeChapter.sources.map((source) => <li key={source.id}><a href={source.url} rel="noreferrer" target="_blank"><strong>{source.title}</strong><span>{source.publisher}</span></a></li>)}</ol>
              </section>
            </>
          ) : (
            <section className="film-history-outline-note">
              <span className="filmverket-card-kicker">Editorial status</span>
              <h3>This chapter is structurally locked, not yet written as full textbook prose.</h3>
              <p>The scope, period, learning objectives and vocabulary are canonical. Full prose, film cases and source apparatus will be materialized chapter by chapter so Film History never presents an outline as finished scholarship.</p>
              <div>{activeChapter.keyTerms.map((term) => <span key={term}>{term}</span>)}</div>
            </section>
          )}

          <nav className="film-history-chapter-navigation" aria-label="Previous and next Film History chapter">
            <ChapterStep
              chapter={filmHistoryBookChapters[activeChapter.number - 2]}
              direction="Previous"
              onOpen={openChapter}
            />
            <ChapterStep
              chapter={filmHistoryBookChapters[activeChapter.number]}
              direction="Next"
              onOpen={openChapter}
            />
          </nav>
        </article>
      </section>
    </main>
  );
}

function ChapterStep({
  chapter,
  direction,
  onOpen,
}: {
  readonly chapter: (typeof filmHistoryBookChapters)[number] | undefined;
  readonly direction: "Previous" | "Next";
  readonly onOpen: (chapterId: string) => void;
}) {
  if (!chapter) return <span />;
  return (
    <button onClick={() => onOpen(chapter.id)} type="button">
      <small>{direction}</small>
      <strong>{String(chapter.number).padStart(2, "0")} · {chapter.title}</strong>
    </button>
  );
}
