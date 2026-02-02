# LoanLens - Intelligent Lender Matching Platform

LoanLens is a web application designed to streamline the business loan underwriting process. It evaluates loan applications against multiple lenders' credit policies to find the best matches, providing clear, actionable insights for brokers and applicants.

## Core Features

-   **Lender Policy Management**: A structured system for managing complex lender credit policies, manually curated for accuracy.
-   **Loan Application Form**: An intuitive form for capturing all necessary business, guarantor, and loan details.
-   **Matching Engine**: A powerful engine that evaluates applications against every lender policy to determine eligibility, calculate a fit score, and provide detailed reasoning.
-   **Dynamic Results Display**: A clear and interactive view of matched and unmatched lenders, with a breakdown of which criteria passed or failed.

## System Architecture

LoanLens is built as a modern, full-stack application using the Next.js App Router.

-   **Frontend**: Built with **React**, **TypeScript**, and styled with **Tailwind CSS** and **ShadCN UI** components for a professional and responsive user experience.
-   **Backend**: Leverages **Next.js Server Components** and **Server Actions**. This server-side logic is co-located with the frontend code, simplifying development and deployment. Server Actions handle form submissions and data processing, acting as secure RPC endpoints.
-   **Data**: In this demonstration environment, all data is stored in-memory within the application's source code (`src/lib/data.ts`). Lender policies are manually defined in this file. In a production environment, this would be replaced by a persistent database like PostgreSQL.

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

3.  **Run the development server:**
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
