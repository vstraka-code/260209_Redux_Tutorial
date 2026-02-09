interface FormStructure {
    name: string;
    email: string;
    message: string;
}

interface Expense {
    description: string;
    amount: number;
    date: string;
    note: string;
    removed: boolean,
}

interface ExpenseList {
    expenses: Expense[];
}


declare module 'eslint-plugin-react-hooks';

/// <reference types="vite/client" />