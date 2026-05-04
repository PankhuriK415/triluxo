# Debales AI - Multi-tenant AI Assistant

A professional, multi-tenant AI Assistant platform built for the Full Stack Developer Internship Assignment.

## 🚀 Key Features
- **Multi-tenant Architecture**: Isolated projects, product instances, and users.
- **Config-driven Admin Dashboard**: Layout and content driven entirely by MongoDB config.
- **Layered API Design**: Access &rarr; Services &rarr; Routes &rarr; Hooks &rarr; UI.
- **Controlled AI Flow**: Real Gemini API integration with simulated Shopify/CRM toggles and step-by-step analysis lines.
- **Premium UX**: Dark-mode first design with Framer Motion animations and responsive layouts.

## 🛠 Tech Stack
- **Frontend**: Next.js 15+ (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion.
- **State Management**: TanStack Query (React Query).
- **Backend**: Next.js Route Handlers, Zod (Validation).
- **Database**: MongoDB + Mongoose.
- **AI**: Google Gemini 1.5 Flash.

## 📦 Setup & Installation

### 1. Prerequisites
- Node.js 18+
- MongoDB (Local or Atlas)
- Gemini API Key ([Get one here](https://aistudio.google.com/app/apikey))

### 2. Environment Variables
Create a `.env.local` file in the root:
```env
MONGODB_URI=mongodb://localhost:27017/triluxo
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Seed the Database
**Important**: You must seed the database to create the demo project, admin user, and dashboard config.
```bash
npm run seed
```

### 5. Run the Application
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## 🧪 Testing Config-driven Admin UI
1. Navigate to the Admin Dashboard (e.g., `/acme-corp/admin`).
2. Open your MongoDB GUI (Compass or Atlas).
3. Find the `dashboardconfigs` collection.
4. Modify the `sections` or `widgets` (e.g., change a widget `type` from `stat` to `chart` or change the `title`).
5. Refresh the dashboard or click "Refresh Config" to see the UI change instantly without code modifications.

## 📁 Project Structure
- `app/`: Next.js App Router (Routes & Layouts).
- `components/`: UI Components (Chat, Admin, Layout).
- `lib/`:
  - `access/`: Pure authorization rules.
  - `services/`: Business logic & AI integration.
  - `models/`: Mongoose schemas.
  - `schemas/`: Zod validation schemas.
- `scripts/`: Seed script for demo data.

## 📄 Documentation
Detailed architecture notes can be found in [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

---
*Developed by Antigravity (AI Coding Assistant)*
