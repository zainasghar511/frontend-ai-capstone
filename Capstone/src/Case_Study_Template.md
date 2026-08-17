# Frontend AI Engineering Capstone: Case Study

**Author:** Muhammad Zain Ul Abieden Asghar  
**Track:** Frontend AI Engineering (FlyRank AI)  
**Live Application URL:** [Insert Netlify/Vercel Production URL]  
**GitHub Repository:** [Insert Repository Link]

---

## 1. Problem Statement & Architecture
Modern web applications demand high interactivity, rich 3D graphics, and seamless AI integrations. The objective of this capstone was to engineer a production-ready, accessible frontend application featuring an interactive **3D Product Configurator** (built with React Three Fiber) and an **AI Agent Movie Search / Streaming Chat Interface** powered by external APIs and LLM tool runners. 

**Tech Stack:**
* React.js, Vite, Tailwind CSS
* React Three Fiber (`@react-three/fiber`, `@react-three/drei`) for 3D web graphics
* Vercel AI SDK & Zod schema validation for AI-assisted UI workflows
* Vitest & React Testing Library for automated component verification

---

## 2. Approach & Development Strategy
To accelerate development while maintaining strict code quality, I leveraged an AI-assisted development workflow using **Claude Code** and **Cursor**. 
* **Component Scaffolding:** Initialized modular components using Vite and React with strict JSX configuration.
* **State Management:** Implemented robust React hooks (`useState`, `useEffect`, `useContext`) for managing global cart states, theme selectors, and real-time search filters.
* **Iterative Prompting:** Broke down complex features (such as 3D canvas rendering and API tool calling) into smaller, testable increments validated through continuous local previewing.

---

## 3. The Hard Parts & AI Workflow Examples

Building this capstone involved overcoming tricky technical hurdles where AI assistance and rigorous debugging were critical. Below are three specific, verifiable examples from my development process:

### Example 1: Successful Prompt & 3D WebGL Configurator Optimization
* **The Challenge:** While building the 3D Product Configurator using React Three Fiber, the 3D canvas rendered perfectly in Firefox, but failed to initialize or display the 3D geometry when opened in Google Chrome. 
* **The AI Workflow:** I used Claude Code to diagnose the browser-specific WebGL context loss. 
* **Prompt Used:** 
  > *"My React Three fiber canvas renders correctly in Firefox, but the 3D object fails to mount and shows a blank screen in Google Chrome. Analyze the canvas initialization, WebGL context attributes, and provide a fallback configuration with proper error boundaries."*
* **Outcome:** The AI identified a WebGL context creation failure related to hardware acceleration flags and updated the canvas setup with explicit context attributes and fallback handling, resolving the cross-browser rendering bug.

### Example 2: Bug Caught & Resolved (API Data Mismatch)
* **The Challenge:** During the integration of the external OMDB / Movie Agent API (`ai-agent-mvp`), query inputs were returning misaligned JSON fields, causing rendering crashes where expected data properties were `undefined`.
* **The Bug & Verification:** The AI initially suggested a loose endpoint structure that didn't match the actual API response schema ("likhta kuch tha ata kuch tha"). I caught this data mismatch during local testing in the browser console.
* **The Fix:** I instructed the AI to inspect the raw response payload structure and implemented strict Zod schema validation alongside fallback handling to normalize the API response before rendering movie cards.

### Example 3: Verification Loop & Quality Assurance
* **The Challenge:** Ensuring that interactive UI components (such as state-communicating buttons, loading transitions, and streaming responses) maintained high performance and accessibility (Lighthouse and WCAG compliance).
* **The Verification Loop:** I established a local verification loop combining automated testing via **Vitest** with manual cross-browser checks. Whenever AI generated component code, I executed test scripts and audited DOM accessibility references (`useRef` and ARIA attributes) to ensure zero regressions before pushing to production.

---

## 4. Conclusion & Key Learnings
This capstone successfully bridges modern 3D graphics, reactive state management, and AI-driven workflows. By combining disciplined human code review with advanced AI assistance ( Claude Code/Cursor), I built a robust, responsive, and production-ready frontend application. compleetd the data