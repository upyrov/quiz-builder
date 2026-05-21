# 📝 Quiz Builder

A full-stack interactive quiz application built with **Next.js** (App Router, React Hook Form, Zod, React Query, Shadcn UI) and **NestJS** (Prisma ORM).

## 🚀 Getting Started

This project is split into two directories: `frontend` and `backend`. You will need two separate terminal windows open to run them simultaneously.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed and your database (PostgreSQL) running.

---

## 1. Backend Setup (NestJS + Prisma)

Open your first terminal and navigate to the backend folder:

```bash
cd backend

```

**Step 1: Install dependencies**

```bash
npm install

```

**Step 2: Configure Environment Variables**
Create a `.env` file in the root of the `backend` folder and add your database connection string:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/quiz_db?schema=public"

```

*(Update this URL to match your specific database setup).*

**Step 3: Set up the Database & Seed Sample Data**
Run the following Prisma commands to sync your schema and populate the database with sample quizzes:

```bash
# Push the schema to your database
npx prisma db push

# Seed the database with sample quizzes
npx prisma db seed

```

**Step 4: Start the Server**

```bash
npm run start:dev

```

The backend API is now running on `http://localhost:3000`.

---

## 2. Frontend Setup (Next.js)

Open your second terminal and navigate to the frontend folder:

```bash
cd frontend

```

**Step 1: Install dependencies**

```bash
npm install

```

**Step 2: Configure Environment Variables**
Create a `.env` file in the root of the `frontend` folder and link it to your backend:

```env
NEXT_PUBLIC_API_URL="http://localhost:3000"

```

**Step 3: Start the Client**

```bash
npm run dev

```

The frontend is now running on `http://localhost:3001` (or `3000` if the backend port was changed).

---

## 💡 Creating a Sample Quiz

There are two ways to get data into the app:

**1. Automatically via Database Seeding**
If you ran the `npx prisma db seed` command during the backend setup, your database is already populated! Just open `http://localhost:3001/quizzes` in your browser to see and interact with the "General Tech Knowledge" and "Retro Video Game Trivia" quizzes.

**2. Manually via the User Interface**
To create a custom quiz from scratch:

1. Navigate to the Quiz Builder route: `http://localhost:3001/create`
2. Enter a **Quiz Title**.
3. Add as many questions as you like using the **Add Question** button.
4. Select the question type (True/False, Short Input, or Multiple Choice Checkbox).
5. Ensure you define the correct answers. For checkboxes, use comma-separated values for both options and answers.
6. Click **Submit Quiz**. You will be automatically redirected to the quiz list where your new quiz is ready to play.
