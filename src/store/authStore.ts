import { create } from "zustand";
import { AUTH_STORAGE_KEY, CURRENT_USER_KEY } from "../utils/constants";

interface User {
    email: string;
    password: string;
    name: string;
}

interface AuthState {
    user: Omit<User, "password"> | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => { success: boolean; error?: string };
    signup: (name: string, email: string, password: string) => { success: boolean; error?: string };
    logout: () => void;
    initialize: () => void;
}

const getStoredUsers = (): User[] => {
    try {
        const users = localStorage.getItem(AUTH_STORAGE_KEY);
        return users ? JSON.parse(users) : [];
    } catch {
        return [];
    }
};

const saveUsers = (users: User[]) => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(users));
};

const saveCurrentUser = (user: Omit<User, "password"> | null) => {
    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
        localStorage.removeItem(CURRENT_USER_KEY);
    }
};

const getCurrentUser = (): Omit<User, "password"> | null => {
    try {
        const user = localStorage.getItem(CURRENT_USER_KEY);
        return user ? JSON.parse(user) : null;
    } catch {
        return null;
    }
};

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,

    initialize: () => {
        const user = getCurrentUser();
        if (user) {
            set({ user, isAuthenticated: true });
        }
    },

    signup: (name, email, password) => {
        const users = getStoredUsers();
        const existingUser = users.find((u) => u.email === email);

        if (existingUser) {
            return { success: false, error: "An account with this email already exists" };
        }

        const newUser = { name, email, password };
        users.push(newUser);
        saveUsers(users);

        const safeUser = { name, email };
        saveCurrentUser(safeUser);
        set({ user: safeUser, isAuthenticated: true });
        return { success: true };
    },

    login: (email, password) => {
        const users = getStoredUsers();
        const user = users.find((u) => u.email === email && u.password === password);

        if (!user) {
            return { success: false, error: "Invalid email or password" };
        }

        const safeUser = { name: user.name, email: user.email };
        saveCurrentUser(safeUser);
        set({ user: safeUser, isAuthenticated: true });
        return { success: true };
    },

    logout: () => {
        saveCurrentUser(null);
        set({ user: null, isAuthenticated: false });
    },
}));
