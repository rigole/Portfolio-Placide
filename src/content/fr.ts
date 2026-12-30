import type { Dictionary } from "./dictionary";

export const fr: Dictionary = {
  meta: {
    title: "Placide Rigole Foleu, ingénieur IA fullstack",
    description: "Ingénieur IA fullstack. Je construis le produit entier, de l’écran que vous touchez au modèle qui travaille derrière.",
  },
  header: {
    navLabel: "Navigation principale",
    work: "Projets",
    articles: "Articles",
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
  sceneLabel: "Particules lumineuses en 3D qui changent de forme au défilement : une interface, une API, une base de données, un espace vectoriel, un réseau de neurones et un bonjour.",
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
      tools: "Gemini, Llama",
      proof: "Dans DocuBot, AI Careers Advisor et Smart Finance",
    },
  },
  work: {
    title: "Des produits IA, construits de bout en bout",
    viewCode: "Voir le code",
    tryLive: "Essayer en ligne",
    inProgress: "En cours",
    careersAdvisor: {
      text: "Donnez-lui votre métier et vos compétences. Il propose les métiers de l’IA qui vous correspondent, et les cours pour y arriver.",
      note: "En test privé",
      imageAlt: "AI Careers Advisor : une conversation sur votre parcours, avec votre profil qui se remplit à droite.",
    },
    docubot: {
      text: "Répond aux questions sur Angular et Spring à partir des docs officielles, et cite ses sources. Choisissez une question et regardez-le chercher.",
      results: "Passages les plus proches",
      mapLabel: "Carte 3D des 401 passages que DocuBot consulte, les plus proches étant reliés à la question choisie.",
      mapCaption: "La vraie mémoire de DocuBot : 401 passages placés selon leur sens.",
    },
    smartFinance: {
      text: "Suit les dépenses face aux budgets, et un modèle de langage transforme les chiffres en conseils.",
      imageAlt: "Tableau de bord Smart Finance avec solde, revenus, dépenses et transactions récentes.",
    },
    fakeNoteChecker: {
      text: "Visez un billet FCFA avec votre téléphone pour le vérifier. L’app est construite, et je passe ensuite à l’entraînement du modèle de vision.",
      drawingLabel: "Un cadre de caméra qui scanne un billet.",
    },
    taskboard: "Des tableaux à glisser-déposer pour les équipes, avec des comptes et leur propre back end.",
    more: {
      title: "Aussi sur GitHub",
      reactShop: "Une boutique en ligne avec panier et paiement, en React et Firebase.",
      airbnbLite: "Une app mobile de réservation, en React Native. En cours.",
    },
  },
  articles: {
    title: "Ce que j’apprends, je l’écris",
    latest: "Derniers articles",
    minutesToRead: "min de lecture",
    all: "Tous mes articles sur dev.to",
  },
  visitors: {
    hiring: {
      title: "Vous recrutez",
      text: "Pour un poste fullstack ou IA, sur site ou à distance. Je travaille en français et en anglais.",
      action: "Parlez-moi du poste",
    },
    building: {
      title: "Vous avez un produit à construire",
      text: "Une app web ou mobile, ou une fonction IA dans un produit que vous avez déjà.",
      action: "Parlez-moi du projet",
    },
  },
  contactTitle: "Construisons quelque chose ensemble",
};
