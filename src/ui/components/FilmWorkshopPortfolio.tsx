import { useMemo, useState, type ChangeEvent } from "react";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import type { WorkshopProgress } from "../../core/filmWorkshopProgress";
import { buildWorkshopPortfolio, createWorkshopPortfolioBackup, previewWorkshopPortfolioBackup, mergeWorkshopPortfolioBackup, MAX_PORTFOLIO_BYTES, type PortfolioRow, type PortfolioImport } from "../../core/filmWorkshopPortfolio";

const copy = {
  nb: { title: "Min læringsportefølje", intro: "Se filmer du har arbeidet med, gå tilbake til valg som bør undersøkes nærmere, og ta med fremdriften til en annen enhet.", all: "Utforsket", started: "Påbegynt", completed: "Gjennomført", revisit: "Til fordypning", answered: "besvart", review: "valg til fordypning", none: "Ingen verksteder i dette utvalget ennå.", more: "Vis flere", export: "Last ned sikkerhetskopi", import: "Importer sikkerhetskopi", local: "Filen inneholder bare verkstedsvar, ikke spillagring, navn eller kontoinformasjon. Import fyller bare inn manglende svar.", invalid: "Kunne ikke lese sikkerhetskopien.", valid: "Gyldige svar i filen", skipped: "Ukjente eller utdaterte svar", added: "Nye svar", preserved: "Eksisterende svar beholdes", apply: "Importer nye svar", cancel: "Avbryt", done: "Import behandlet. Se oppdatert fremdrift og lagringsstatus.", downloadError: "Kunne ikke laste ned sikkerhetskopien." },
  en: { title: "My learning portfolio", intro: "Review films you have explored, revisit choices that need further study, and carry your progress to another device.", all: "Explored", started: "In progress", completed: "Completed", revisit: "Further study", answered: "answered", review: "choices for further study", none: "No workshops in this selection yet.", more: "Show more", export: "Download backup", import: "Import backup", local: "The file contains workshop answers only, not game saves, names or account details. Import only fills missing answers.", invalid: "Could not read the backup.", valid: "Valid answers in file", skipped: "Unknown or outdated answers", added: "New answers", preserved: "Existing answers preserved", apply: "Import new answers", cancel: "Cancel", done: "Import processed. See updated progress and storage status.", downloadError: "Could not download the backup." },
  fr: { title: "Mon portfolio d’apprentissage", intro: "Retrouvez les films explorés, approfondissez certains choix et transférez votre progression vers un autre appareil.", all: "Explorés", started: "En cours", completed: "Terminés", revisit: "À approfondir", answered: "réponses", review: "choix à approfondir", none: "Aucun atelier dans cette sélection.", more: "Afficher plus", export: "Télécharger la sauvegarde", import: "Importer une sauvegarde", local: "Le fichier contient uniquement les réponses, sans sauvegarde de jeu, nom ni données de compte. L’import complète seulement les réponses manquantes.", invalid: "Impossible de lire la sauvegarde.", valid: "Réponses valides dans le fichier", skipped: "Réponses inconnues ou obsolètes", added: "Nouvelles réponses", preserved: "Réponses existantes conservées", apply: "Importer les nouvelles réponses", cancel: "Annuler", done: "Import traité. Consultez la progression et l’état du stockage.", downloadError: "Impossible de télécharger la sauvegarde." },
  pt: { title: "O meu portefólio de aprendizagem", intro: "Reveja os filmes explorados, aprofunde escolhas e transfira o progresso para outro dispositivo.", all: "Exploradas", started: "Em curso", completed: "Concluídas", revisit: "A aprofundar", answered: "respondidas", review: "escolhas a aprofundar", none: "Ainda não há oficinas nesta seleção.", more: "Mostrar mais", export: "Descarregar cópia de segurança", import: "Importar cópia de segurança", local: "O ficheiro contém apenas respostas das oficinas, sem gravação do jogo, nome ou dados de conta. A importação só preenche respostas em falta.", invalid: "Não foi possível ler a cópia.", valid: "Respostas válidas no ficheiro", skipped: "Respostas desconhecidas ou desatualizadas", added: "Novas respostas", preserved: "Respostas existentes preservadas", apply: "Importar novas respostas", cancel: "Cancelar", done: "Importação processada. Consulte o progresso e o estado do armazenamento.", downloadError: "Não foi possível descarregar a cópia." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;
type Filter = "all" | "started" | "completed" | "revisit";
const filters: readonly Filter[] = ["all", "started", "completed", "revisit"];

export function FilmWorkshopPortfolio({ rows, progress, language, onOpen, onMerge }: {
  readonly rows: readonly PortfolioRow[];
  readonly progress: WorkshopProgress;
  readonly language: FilmWorkLanguage;
  readonly onOpen: (id: string) => void;
  readonly onMerge: (incoming: WorkshopProgress) => void;
}) {
  const ui = copy[language];
  const [filter, setFilter] = useState<Filter>("all");
  const [limit, setLimit] = useState(24);
  const [pending, setPending] = useState<PortfolioImport | null>(null);
  const [notice, setNotice] = useState<"done" | "downloadError" | null>(null);
  const items = useMemo(() => buildWorkshopPortfolio(rows, progress), [rows, progress]);
  const byFilter = {
    all: items, started: items.filter(i => !i.completed),
    completed: items.filter(i => i.completed), revisit: items.filter(i => i.revisit > 0),
  };
  const matches = byFilter[filter];
  const preview = pending?.ok ? mergeWorkshopPortfolioBackup(progress, pending.progress, rows) : null;

  function download() {
    try {
      const url = URL.createObjectURL(new Blob([createWorkshopPortfolioBackup(rows, progress)], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url; link.download = "filmwork-workshop-portfolio.json";
      document.body.appendChild(link); link.click(); link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice(null);
    } catch { setNotice("downloadError"); }
  }
  async function chooseBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setNotice(null);
    try {
      setPending(file.size > MAX_PORTFOLIO_BYTES ? { ok: false } : previewWorkshopPortfolioBackup(await file.text(), rows));
    } catch { setPending({ ok: false }); }
  }

  return <section className="film-workshop-progress film-workshop-portfolio">
    <h3>{ui.title}</h3><p>{ui.intro}</p>
    <div className="film-guide-filters" role="group" aria-label={ui.title}>{filters.map(f => <button type="button" key={f} aria-pressed={filter === f} onClick={() => { setFilter(f); setLimit(24); }}>{ui[f]} ({byFilter[f].length})</button>)}</div>
    {matches.length ? <div className="film-workshop-portfolio-list">{matches.slice(0, limit).map(item => <button className="film-guide-card" type="button" key={item.row.id} onClick={() => onOpen(item.row.id)}>
      <span className="film-guide-year">{item.row.year}</span><strong>{item.row.title}</strong><small>{item.answered}/{item.total} {ui.answered} · {item.revisit} {ui.review}</small>
    </button>)}</div> : <p>{ui.none}</p>}
    {matches.length > limit && <button type="button" className="filmverket-secondary-action" onClick={() => setLimit(n => n + 24)}>{ui.more}</button>}
    <details className="film-workshop-portfolio-transfer"><summary>{ui.export} / {ui.import}</summary>
      <p>{ui.local}</p>
      <button type="button" className="filmverket-secondary-action" onClick={download}>{ui.export}</button>
      <label>{ui.import}<input type="file" accept=".json,application/json" onChange={chooseBackup} /></label>
      {pending && !pending.ok && <p role="alert">{ui.invalid}</p>}
      {pending?.ok && preview && <div className="film-workshop-portfolio-preview">
        <p>{ui.valid}: {pending.count} · {ui.skipped}: {pending.skipped}</p><p>{ui.added}: {preview.added} · {ui.preserved}: {preview.preserved}</p>
        <div className="film-guide-filters"><button type="button" disabled={preview.added === 0} onClick={() => { onMerge(pending.progress); setPending(null); setNotice("done"); }}>{ui.apply}</button><button type="button" onClick={() => setPending(null)}>{ui.cancel}</button></div>
      </div>}
      {notice && <p role="status">{ui[notice]}</p>}
    </details>
  </section>;
}
