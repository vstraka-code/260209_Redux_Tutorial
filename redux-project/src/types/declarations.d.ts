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

    
// LOGIN & AUTH
interface LoginModel {
    email: any;
    password: any;
}

interface LoginData {
    email: any;
    password: any;
}

interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    tier: string;
    isValidLicense: boolean;
}

interface LoginResults {
    user: User;
}

interface AuthContextType {
    user: User | null;
    login: (User) => void;
    logout: () => void;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

interface RejectedValue {
    message: string;
    status?: number;
}

interface User {
    id: string;
    email: any;
    role: UserRole;
    token: string;
}

type UserRole = "guest" | "owner" | "admin";
// guest: "guest", // can do nothing, just look
// owner: "owner", // can add, edit, delete
// admin: "admin", // can view/fetch, add, edit, delete

interface ErrorResponse {
    type: string,
    title: string,
    status: number,
    detail: string,
    instance: string
}

declare module 'eslint-plugin-react-hooks';

/// <reference types="vite/client" />