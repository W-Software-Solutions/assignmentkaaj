# LoanLens - Intelligent Lender Matching Platform

LoanLens is a web application designed to streamline the business loan underwriting process. It evaluates loan applications against multiple lenders' credit policies to find the best matches, providing clear, actionable insights for brokers and applicants.

## Core Features

-   **Lender Policy Management**: A structured system for managing complex lender credit policies.
-   **AI-Powered PDF Parsing**: Upload a lender's PDF guideline, and our AI will attempt to parse it into a structured policy, making it easy to add new lenders.
-   **Loan Application Form**: An intuitive form for capturing all necessary business, guarantor, and loan details.
-   **Matching Engine**: A powerful engine that evaluates applications against every lender policy to determine eligibility, calculate a fit score, and provide detailed reasoning.
-   **Dynamic Results Display**: A clear and interactive view of matched and unmatched lenders, with a breakdown of which criteria passed or failed.
-   **AI Recommendations**: For existing applications, get a concise, AI-generated summary of lender recommendations.

## System Architecture

LoanLens is built as a modern, full-stack application using the Next.js App Router.

-   **Frontend**: Built with **React**, **TypeScript**, and styled with **Tailwind CSS** and **ShadCN UI** components for a professional and responsive user experience.
-   **Backend**: Leverages **Next.js Server Components** and **Server Actions**. This server-side logic is co-located with the frontend code, simplifying development and deployment. Server Actions handle form submissions and data processing, acting as secure RPC endpoints.
-   **Generative AI**: AI features, such as PDF parsing and recommendations, are powered by **Google's Gemini models** orchestrated through **Genkit**.
-   **Data**: In this demonstration environment, all data is stored in-memory within the application's source code (`src/lib/data.ts`). In a production environment, this would be replaced by a persistent database like PostgreSQL or Firestore.

## Local Development Setup

To run this project locally, you would typically follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd loanlens
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:9002`.

## "API" Documentation (Server Actions)

Instead of a traditional REST API, LoanLens uses Next.js Server Actions. These are functions defined on the server that can be called directly from client components.

-   `processApplicationAndEncode(formData: FormData)`:
    -   **File**: `src/app/actions.ts`
    -   **Description**: The primary action for new loan applications. It validates the form data, runs it through the matching engine, and returns a Base64-encoded JSON string of the new application object (including match results).
    -   **Trigger**: Called from the "New Application" form (`src/app/applications/new/application-form.tsx`).

-   `aiLenderRecommendation(input: AiLenderRecommendationInput)`:
    -   **File**: `src/ai/ai-lender-recommendation.ts`
    -   **Description**: A Genkit flow that takes key application details and returns an AI-generated recommendation.
    -   **Trigger**: Called from the application details page (`src/app/applications/[id]/ai-recommendation.tsx`).

-   `extractLenderPolicyFromPdf(pdfDataUri: string)`:
    -   **File**: `src/app/lenders/new/actions.ts`
    -   **Description**: A new action that takes a PDF file (as a data URI), passes it to a Genkit flow for parsing, and returns the extracted policy as a JSON string.
    -   **Trigger**: Called from the "Add Lender" page (`src/app/lenders/new/policy-parser.tsx`).
