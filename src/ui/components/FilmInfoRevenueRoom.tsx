import { useState } from "react";
import { FILM_AFFILIATE_AGREEMENTS, FILM_AFFILIATE_LINKS, resolveFilmAffiliateLink } from "../../core/filmInfoAffiliate";
import type { FilmWorkLanguage } from "../../core/filmWorkLanguage";
import { useFilmWorkLanguage } from "../filmWorkLanguage";
import "./filmInfoRevenueRoom.css";

const labels = {
  nb: { title: "FilmInfo · Inntektsrom", intro: "Lokal arbeidsoversikt. Ingen konto er tilkoblet. Opplysninger du fyller inn, lagres ikke eller sendes videre.", agreements: "Partneravtaler", pending: "Avventer", approved: "Godkjent", paused: "Pauset", active: "Aktive partnerlenker", report: "Partnerens rapport", period: "Rapportperiode", provider: "Partner", currency: "Valuta", clicks: "Rapporterte klikk", sales: "Godkjente salg", commission: "Godkjent provisjon", paid: "Utbetalt provisjon", rate: "Konverteringsrate", perClick: "Provisjon per klikk", missing: "Ingen rapportdata", reset: "Nullstill rapport", manual: "Skriv inn aggregerte tall fra én partners rapport. Ikke bruk personopplysninger, kontonumre eller passord.", caveat: "Tallene er manuelt oppgitt, ikke automatisk verifisert. Ikke bland perioder eller valutaer." },
  en: { title: "FilmInfo · Revenue room", intro: "Local workspace. No account is connected. Entries are neither saved nor transmitted.", agreements: "Partner agreements", pending: "Pending", approved: "Approved", paused: "Paused", active: "Active affiliate links", report: "Partner report", period: "Reporting period", provider: "Partner", currency: "Currency", clicks: "Reported clicks", sales: "Approved sales", commission: "Approved commission", paid: "Paid commission", rate: "Conversion rate", perClick: "Commission per click", missing: "No report data", reset: "Reset report", manual: "Enter aggregate figures from one partner report. Do not enter personal information, account numbers or passwords.", caveat: "Figures are manually entered, not automatically verified. Do not mix periods or currencies." },
  fr: { title: "FilmInfo · Revenus", intro: "Espace de travail local. Aucun compte connecté. Les données saisies ne sont ni enregistrées ni transmises.", agreements: "Accords partenaires", pending: "En attente", approved: "Approuvé", paused: "Suspendu", active: "Liens affiliés actifs", report: "Rapport partenaire", period: "Période du rapport", provider: "Partenaire", currency: "Devise", clicks: "Clics déclarés", sales: "Ventes approuvées", commission: "Commission approuvée", paid: "Commission versée", rate: "Taux de conversion", perClick: "Commission par clic", missing: "Aucune donnée", reset: "Réinitialiser", manual: "Saisissez les chiffres agrégés d’un seul rapport partenaire. Ne saisissez ni données personnelles, ni coordonnées bancaires, ni mots de passe.", caveat: "Chiffres saisis manuellement, non vérifiés automatiquement. Ne mélangez pas les périodes ni les devises." },
  pt: { title: "FilmInfo · Receitas", intro: "Área de trabalho local. Nenhuma conta ligada. Os dados introduzidos não são guardados nem enviados.", agreements: "Acordos de parceria", pending: "Pendente", approved: "Aprovado", paused: "Suspenso", active: "Ligações de afiliado ativas", report: "Relatório do parceiro", period: "Período do relatório", provider: "Parceiro", currency: "Moeda", clicks: "Cliques reportados", sales: "Vendas aprovadas", commission: "Comissão aprovada", paid: "Comissão paga", rate: "Taxa de conversão", perClick: "Comissão por clique", missing: "Sem dados", reset: "Repor relatório", manual: "Introduza os totais de um único relatório. Não introduza dados pessoais, dados bancários ou palavras-passe.", caveat: "Valores introduzidos manualmente, sem verificação automática. Não misture períodos ou moedas." },
} satisfies Record<FilmWorkLanguage, Record<string, string>>;

const providers = { "sf-anytime": "SF Anytime", amazon: "Amazon", apple: "Apple TV", viaplay: "Viaplay" };
type Field = "clicks" | "sales" | "commission" | "paid";
const fields: readonly Field[] = ["clicks", "sales", "commission", "paid"];
const empty = { clicks: "", sales: "", commission: "", paid: "" };
function parse(value: string, integer = false): number | null {
  if (!value.trim() || !/^\d+(?:[.,]\d+)?$/.test(value)) return null;
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) && n >= 0 && (!integer || Number.isSafeInteger(n)) ? n : null;
}

export function FilmInfoRevenueRoom() {
  const [language] = useFilmWorkLanguage();
  const ui = labels[language];
  const [provider, setProvider] = useState<keyof typeof providers>("sf-anytime");
  const [currency, setCurrency] = useState("NOK");
  const [period, setPeriod] = useState("");
  const [values, setValues] = useState<Record<Field, string>>(empty);
  const clicks = parse(values.clicks, true);
  const sales = parse(values.sales, true);
  const commission = parse(values.commission);
  const paid = parse(values.paid);
  const formatMoney = (n: number | null) => n === null ? ui.missing : new Intl.NumberFormat(language, { style: "currency", currency }).format(n);
  const activeLinks = FILM_AFFILIATE_LINKS.filter(link => resolveFilmAffiliateLink(link.filmId, link.partner, link.market, link.destination).affiliate).length;
  const reset = () => { setValues(empty); setPeriod(""); };
  return (
    <section className="film-info-revenue" aria-label={ui.title}>
      <h2>{ui.title}</h2><p>{ui.intro}</p>
      <h3>{ui.agreements}</h3>
      <ul>{FILM_AFFILIATE_AGREEMENTS.map(a => <li key={a.partner + a.market}>{providers[a.partner]} · {a.market.toUpperCase()} · {ui[a.status]}</li>)}</ul>
      <p>{ui.active}: <strong>{activeLinks}</strong></p>
      <h3>{ui.report}</h3><p>{ui.manual}</p>
      <div className="film-info-revenue-fields">
        <label>{ui.provider}<select value={provider} onChange={e => { setProvider(e.target.value as keyof typeof providers); reset(); }}>{Object.entries(providers).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
        <label>{ui.period}<input type="month" value={period} onChange={e => { setPeriod(e.target.value); setValues(empty); }} /></label>
        <label>{ui.currency}<select value={currency} onChange={e => { setCurrency(e.target.value); setValues(empty); }}>{["NOK","SEK","DKK","EUR","GBP","USD","BRL"].map(c => <option key={c}>{c}</option>)}</select></label>
        {fields.map(field => <label key={field}>{ui[field]}<input type="number" min="0" step={field === "clicks" || field === "sales" ? "1" : "any"} inputMode={field === "clicks" || field === "sales" ? "numeric" : "decimal"} value={values[field]} onChange={e => setValues(previous => ({ ...previous, [field]: e.target.value }))} aria-invalid={values[field] !== "" && parse(values[field], field === "clicks" || field === "sales") === null} /></label>)}
      </div>
      <dl className="film-info-revenue-totals">
        <div><dt>{ui.commission}</dt><dd>{formatMoney(commission)}</dd></div>
        <div><dt>{ui.paid}</dt><dd>{formatMoney(paid)}</dd></div>
        <div><dt>{ui.rate}</dt><dd>{clicks !== null && clicks > 0 && sales !== null ? new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 2 }).format(sales / clicks) : ui.missing}</dd></div>
        <div><dt>{ui.perClick}</dt><dd>{formatMoney(clicks !== null && clicks > 0 && commission !== null ? commission / clicks : null)}</dd></div>
      </dl>
      <p>{ui.caveat}</p><button className="secondary-button" type="button" onClick={reset}>{ui.reset}</button>
    </section>
  );
}
