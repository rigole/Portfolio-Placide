import type { Dictionary } from "./dictionary";

export const fr: Dictionary = {
  meta: {
    title: "Placide Rigole Foleu, ingénieur IA fullstack",
    description: "Ingénieur IA fullstack. Je construis le produit entier, de l’écran que vous touchez au modèle qui travaille derrière.",
  },
  header: {
    navLabel: "Navigation principale",
    work: "Projets",
    ask: "Mon IA",
    contact: "Contact",
    otherLanguage: { short: "EN", label: "Read in English" },
  },
  hero: {
    title: ["Ingénieur IA", "fullstack"],
    intro: "Je suis Placide. Je construis le produit entier, de l’écran que vous touchez au modèle qui travaille derrière.",
    seeWork: "Voir mes projets",
    askAi: "Interroger mon IA",
    pause: "Mettre en pause",
    play: "Relancer la visite",
  },
  sceneLabel: "Particules lumineuses en 3D qui changent de forme au défilement : une interface, une API, une base de données, un espace vectoriel et un réseau de neurones.",
  layers: {
    interface: {
      name: "Interface",
      text: "Ce que les gens voient et touchent. Tout doit sembler évident, sur ordinateur comme sur téléphone.",
      tools: "Angular, React, React Native",
      proof: "Dans AI Careers Advisor, Taskboard et Airbnb Lite",
    },
    api: {
      name: "API",
      text: "Là où vivent les règles : qui peut se connecter, ce qu’il peut faire et ce qui se passe ensuite.",
      tools: "FastAPI, Spring Boot, Node.js",
      proof: "Dans AI Careers Advisor, Smart Finance et Taskboard",
    },
    data: {
      name: "Données",
      text: "Ce dont le produit se souvient. Si cette couche est fausse, rien au-dessus ne peut être juste.",
      tools: "PostgreSQL, MySQL, MongoDB",
      proof: "Dans AI Careers Advisor, Smart Finance et Taskboard",
    },
    vectors: {
      name: "Vecteurs",
      text: "Chercher par le sens, pas par mot-clé. Les idées semblables sont proches, donc le bon passage est facile à trouver. Ce nuage est la vraie mémoire de DocuBot.",
      tools: "Embeddings, pgvector, Chroma",
      proof: "Dans DocuBot et AI Careers Advisor",
    },
    model: {
      name: "Modèle",
      text: "Il lit ce que la recherche a trouvé et rédige la réponse. Mon travail : lui donner les bons faits et lui faire citer ses sources.",
      tools: "Gemini, Llama, Claude",
      proof: "Dans DocuBot, AI Careers Advisor et Smart Finance",
    },
  },
};
