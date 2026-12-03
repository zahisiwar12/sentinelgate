// Contenu de la page d'accueil, repris des pages existantes (login, dashboard, lib/detection.ts).

// Un nom de module par section du tableau de bord (textures dans app/page.tsx).
export const materials = ["Flux", "Signal", "Décision", "Pare-feu", "Confiance", "Traçabilité"];

// Les trois zones du score de danger (seuils par défaut de lib/settings.ts).
export const zones = [
  { from: 0, to: 50, label: "Calme", text: "Rien ne se passe : l'IP est simplement observée." },
  { from: 50, to: 80, label: "Alerte", text: "Une alerte est créée et un e-mail part vers l'administrateur." },
  { from: 80, to: 100, label: "Proposition", text: "Un blocage est proposé. Il attend votre décision." },
];

export const site = {
  name: "SentinelGate",
  status: "Système actif",
  loginTitle: "Connexion administrateur",
  loginText: "Accédez au tableau de bord de supervision.",
  login: { href: "/login", label: "Se connecter" },
  origin: "TP Authentification",
};

export const nav = [
  { href: "#methode", label: "La méthode" },
  { href: "#salons", label: "Le tableau de bord" },
  { href: "#seuils", label: "Les seuils" },
];

// Les sections du tableau de bord, avec leurs sous-titres réels.
export const pillars = [
  {
    key: "tentatives",
    title: "Tentatives",
    text: "L'historique de chaque connexion : source (IP), système, compte visé et résultat.",
  },
  {
    key: "alertes",
    title: "Alertes",
    text: "Déclenchées quand le score d'une IP dépasse 50 %.",
  },
  {
    key: "propositions",
    title: "Propositions de blocage",
    text: "Approuvez ou rejetez chaque proposition.",
  },
  {
    key: "regles",
    title: "Règles actives",
    text: "Chaque règle expire automatiquement après 24 heures.",
  },
  {
    key: "liste-blanche",
    title: "Liste blanche",
    text: "Ces adresses IP ne sont jamais proposées au blocage, quel que soit leur score.",
  },
  {
    key: "audit",
    title: "Journal d'audit",
    text: "Qui a décidé quoi, et quand.",
  },
];

// Le fonctionnement réel de la détection (lib/detection.ts).
export const method = [
  {
    n: "I",
    title: "Observer",
    text: "Chaque IP est observée sur une fenêtre de cinq minutes : échecs de connexion, comptes distincts visés, régularité des délais.",
  },
  {
    n: "II",
    title: "Évaluer",
    text: "Un score de danger réunit deux regards : les seuils (dix échecs de référence) et un modèle Isolation Forest. Le plus prudent l'emporte.",
  },
  {
    n: "III",
    title: "Alerter",
    text: "Au-delà du seuil d'alerte, une alerte est créée et un e-mail part : force brute, ou credential stuffing dès cinq comptes visés.",
  },
  {
    n: "IV",
    title: "Décider",
    text: "Au-delà du seuil de blocage, une proposition attend l'administrateur. Rien n'est bloqué sans décision humaine.",
  },
];

export const figures = [
  { value: "5", unit: "min", label: "Fenêtre d'observation" },
  { value: "50", unit: "%", label: "Seuil d'alerte" },
  { value: "80", unit: "%", label: "Seuil de blocage proposé" },
  { value: "24", unit: "h", label: "Durée d'une règle" },
];

export const stats = [
  "Tentatives enregistrées",
  "Alertes en attente",
  "Règles actives",
  "IP en liste blanche",
  "IP bloquées",
];

export const thresholdNote =
  "Le seuil de blocage doit toujours être supérieur ou égal au seuil d'alerte.";
