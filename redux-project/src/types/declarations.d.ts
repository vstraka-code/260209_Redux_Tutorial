interface FormStructure {
    name: string;
    email: string;
    message: string;
}

interface Expense {
    id: string;
    description: string;
    amount: number;
    date: string;
    note: string;
    category: Category;
}

type Category = "Food" | "Entertainment" | "Housing" | "Health" | "Other";

/* interface ExpenseList {
    expenses: Expense[];
} */

declare module 'eslint-plugin-react-hooks';

/// <reference types="vite/client" />