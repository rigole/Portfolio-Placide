export type DocubotQuestion = {
  question: string;
  /** Position of the question on the map, from -99 to 99. */
  position: readonly [number, number, number];
  /** Closest passages, best first: index in DOCUBOT_VECTORS, similarity in %, title. */
  results: readonly { index: number; score: number; title: string }[];
};

/** Real searches made with DocuBot. Its documentation is in English. */
export const DOCUBOT_QUESTIONS: readonly DocubotQuestion[] = [
  {
    question: "How do I inject a service into a component?",
    position: [-65, 19, 61],
    results: [
      { index: 12, score: 72, title: "Injecting services" },
      { index: 13, score: 64, title: "Injecting services in other services" },
      { index: 30, score: 60, title: "Modifiers with constructor injection" },
      { index: 31, score: 59, title: "Logical structure of the template" },
      { index: 26, score: 58, title: "self" },
    ],
  },
  {
    question: "How do Angular signals track changes?",
    position: [-96, -5, 15],
    results: [
      { index: 82, score: 68, title: "Reading signals in OnPush components" },
      { index: 69, score: 55, title: "What are signals?" },
      { index: 76, score: 53, title: "Reactive contexts" },
      { index: 72, score: 53, title: "Computed signals" },
      { index: 56, score: 51, title: "Data flow in forms" },
    ],
  },
  {
    question: "What happens when a transaction rolls back?",
    position: [9, -50, 32],
    results: [
      { index: 393, score: 49, title: "Using the ReactiveTransactionManager" },
      { index: 391, score: 48, title: "Using the PlatformTransactionManager" },
      { index: 385, score: 47, title: "TransactionalOperator can be used in two ways" },
      { index: 378, score: 46, title: "Code within the callback can roll the transaction back by calling the" },
      { index: 364, score: 43, title: "@Transactional Settings" },
    ],
  },
];
