/** What stays the same in every language: names, technologies and links. */
export const PROJECTS = {
  careersAdvisor: { name: "AI Careers Advisor", stack: "Angular, FastAPI, pgvector, Gemini" },
  docubot: {
    name: "DocuBot",
    live: "https://docubot-rag-isx5w8xqz4z2gmvgq57gxv.streamlit.app/",
    code: "https://github.com/rigole/angular-springboot-rag",
  },
  smartFinance: {
    name: "Smart Finance",
    stack: "Angular, Spring Boot, PostgreSQL, Llama",
    code: "https://github.com/rigole/smart-finance",
  },
  fakeNoteChecker: { name: "Fake Note Checker", stack: "React Native, Expo, TypeScript" },
  taskboard: {
    name: "Taskboard",
    stack: "React, Spring Boot, PostgreSQL",
    code: "https://github.com/rigole/taskboard",
  },
  reactShop: { name: "React Shop", code: "https://github.com/rigole/react-shop" },
  airbnbLite: { name: "Airbnb Lite", code: "https://github.com/rigole/airbnb-lite" },
} as const;

export const CONTACT = {
  email: "foplacide@gmail.com",
  github: "https://github.com/rigole",
  linkedin: "https://linkedin.com/in/placide-rigole-foleu",
} as const;
