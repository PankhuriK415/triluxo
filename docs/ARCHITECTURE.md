# Multi-tenant AI Assistant Architecture

## 1. Overview
This project is built as a multi-tenant platform where each **Project** acts as a tenant boundary. Within each project, multiple **Product Instances** (AI Assistants) can be created, and **Users** are assigned to projects with specific roles.

## 2. Layered API Architecture
The project strictly follows the mandatory layering required:

1. **Access Layer (`lib/access/rules.ts`)**: Pure functions that take a user and resource to return a boolean. No DB calls here.
2. **Service Layer (`lib/services/`)**: Orchestrates business logic, calls AI APIs, and manages database transactions.
3. **Route Layer (`app/api/`)**: Thin handlers that validate input using Zod, call services, and return JSON responses.
4. **Hook Layer (`hooks/` or inline)**: Manages server state using TanStack Query, handles loading/error states.
5. **UI Layer (`components/`)**: Purely visual components that consume hooks and render state.

## 3. Multi-tenant Model
- **Projects**: The top-level namespace. Projects have a `slug` used in URLs (e.g., `/acme-corp/...`).
- **Product Instances**: Specific instances of an AI product (e.g., "Sales Bot", "Support Agent") linked to a Project.
- **Users**: Users have a `role` (admin vs member) and a list of `projectIds` they can access.
- **Conversations**: Scoped to both a `projectId` and `productInstanceId`.
- **Messages**: Contain both the content and "step" lines (analyzing, querying integrations).

## 4. Config-driven Admin Dashboard
The Admin Dashboard is the only part of the UI that is **completely data-driven**.
- **Schema**: The `DashboardConfig` model stores an array of `sections`, each containing `widgets`.
- **Widgets**: Have a `type` (stat, chart, recent_activity, etc.), `title`, `width`, and `config`.
- **Rendering**: The `DashboardRenderer` component maps these types to React components dynamically.
- **Flexibility**: Editing the MongoDB document allows changing the entire dashboard layout, widget types, and order without a single line of code change.

## 5. Controlled AI Flow
The AI service (`lib/services/aiService.ts`) decides when to "query" simulated integrations (Shopify/CRM) based on the project toggles and user prompt. It returns "step" lines that the UI displays to show transparency in the AI's "thought process".
