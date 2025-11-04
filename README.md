I built a Finance Management Dashboard using Next.js that allows small business owners to create, manage, and track their invoices, automatically calculate VAT, and view financial summaries through responsive charts.
I handled user login and session management using local storage, so the app works without relying on any external backend service.


Tech Stack
- Next.js (Frontend Framework)
- TailwindCSS (Styling)
- ShadCN/UI (UI Components)
- Recharts (Charts)
- Local Storage (Authentication & Data Persistence)

Setup Instructions

# 1. Install dependencies
npm install
# 2. Run the development server
npm run dev

Authentication Note
User authentication and persistence are implemented using localStorage, meaning:
User info is stored locally in the browser.
On logout, data is cleared from storage.
No external authentication service (like Appwrite) is required.


Live Demo
I deployed this project on Vercel directly from my GitHub repository.
You can check out the live version of the app here:

👉 financial-management-delta.vercel.app
