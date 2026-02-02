# Architectural & Design Decisions

This document outlines the key decisions made during the implementation of the LoanLens platform, including justifications, trade-offs, and potential future improvements.

## 1. Technology Stack

-   **Backend**: The project uses **Next.js with Server Components and Server Actions** instead of a separate Python/FastAPI backend.
    -   **Justification**: This aligns with modern full-stack JavaScript frameworks, reducing the complexity of managing a separate backend server and enabling tight integration between the frontend and backend logic. Server Actions provide a secure and efficient way to handle form submissions and data mutations, fulfilling the role of traditional REST API endpoints.
    -   **Trade-off**: We lose the Python ecosystem, which is powerful for data science and PDF parsing. However, we can achieve similar results using Node.js libraries and AI services.

-   **AI/Generative AI**: **Google's Gemini models via Genkit** are used for AI-powered features.
    -   **Justification**: Genkit provides a structured and maintainable way to build and manage AI flows, including features like structured output (with Zod schemas) which is critical for the PDF parsing feature.

-   **Workflow Orchestration**: **Hatchet was not used**.
    -   **Justification**: The core requirement of parallel processing can be conceptually handled with `Promise.all` in a server-side Node.js environment for concurrent, non-blocking I/O. For a project of this scale within the Next.js ecosystem, bringing in a dedicated workflow orchestrator would add significant complexity. Serverless functions (which Server Actions run on) can scale horizontally to handle concurrent requests.

## 2. Lender Policy Management

-   **Policy Structure**: Policies are manually structured as a JSON object (`src/lib/data.ts`) based on a TypeScript interface (`src/lib/types.ts`).
    -   **Justification**: This approach is straightforward and makes the policy data easy to read and manage within the codebase. The `PolicyCriterion` type is designed to be extensible.
    -   **Simplification**: Instead of a full database schema, we use in-memory data. This is a constraint of the development environment but allows us to build and test the matching logic without database setup overhead.

-   **PDF Parsing**: A new AI-powered feature has been added to parse lender PDFs.
    -   **Justification**: This directly addresses a key requirement for extensibility. It provides a "first pass" at structuring data from a new lender document, significantly speeding up the process of adding a new lender.
    -   **Simplification**: The feature extracts the policy and displays it as JSON text. The user must then manually copy this into the `data.ts` file. A fully automated system would require write access to the file system or a database, which is outside the scope of this environment.

-   **Policy Editing**: The UI for editing policies exists, but the "Save" functionality is not connected to a persistent backend.
    -   **Justification**: This is a limitation of the stateless development environment. The UI demonstrates the intended user experience.

## 3. Matching Engine

-   **Fit Score Calculation**: The fit score is a simple percentage of met criteria: `(metCriteriaCount / totalCriteria) * 100`.
    -   **Justification**: This provides a clear, transparent, and easily understandable ranking metric.
    -   **Future Improvement**: A more sophisticated system could be implemented where each criterion has a "weight". This would allow for more nuanced scoring (e.g., a FICO score miss is more significant than a minor loan amount discrepancy). This could be added as a property to the `PolicyCriterion` type.

-   **Rejection Reasons**: The engine provides specific reasons for failure, and the UI has been updated to show a human-readable explanation.
    -   **Justification**: This is critical for user experience, as it gives clear, actionable feedback to the loan applicant or broker.

## 4. Persistence & State Management

-   **Database**: No database is used. All application and lender data is stored in-memory in `src/lib/data.ts`.
    -   **Justification**: This is a major simplification due to environment constraints. It allows the focus to remain on the application logic rather than infrastructure.
    -   **Trade-off**: The application is not persistent. Any new applications or policy edits are lost on refresh. To demonstrate the "new application" flow, the application data is encoded into the URL and passed to the results page.

## 5. Future Improvements

With more time, the following features would be prioritized:

1.  **Full Persistence**: Integrate a database like PostgreSQL or Firestore to save all lender policies, loan applications, and match results. This would enable full CRUD functionality.
2.  **Weighted Fit Scoring**: Enhance the `PolicyCriterion` model to include a weight, allowing for more accurate and flexible lender ranking.
3.  **Advanced Derived Features**: Collect more detailed application data (e.g., business debt, equipment purchase date) to calculate and match against more complex criteria like debt-to-revenue ratios or equipment age.
4.  **Testing**: Build out a comprehensive test suite using a framework like Jest or Vitest to cover the matching engine, API routes (Server Actions), and key UI components.
