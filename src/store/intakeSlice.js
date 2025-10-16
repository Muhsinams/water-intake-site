import { createSlice } from "@reduxjs/toolkit";

// Helper: Get current user email from localStorage
const getCurrentUserEmail = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.email || null;
};

// Load intake entries for the logged-in user
const loadFromLocalStorage = () => {
    const email = getCurrentUserEmail();
    if (!email) return [];

    const data = localStorage.getItem(`intakeEntries_${email}`);
    return data ? JSON.parse(data) : [];
};

// Save entries per user
const saveToLocalStorage = (entries) => {
    const email = getCurrentUserEmail();
    if (!email) return;

    localStorage.setItem(`intakeEntries_${email}`, JSON.stringify(entries));
};

export const intakeSlice = createSlice({
    name: "intake",
    initialState: {
        entries: loadFromLocalStorage(),
    },
    reducers: {
    addIntake: (state, action) => {
        state.entries.push(action.payload);
        saveToLocalStorage(state.entries);
    },
    deleteIntake: (state, action) => {
        state.entries = state.entries.filter(e => e.date !== action.payload);
        saveToLocalStorage(state.entries);
    },
    resetIntake: (state) => {
        state.entries = [];
    },
    loadUserEntries: (state) => {
        const email = JSON.parse(localStorage.getItem("user"))?.email;
        if (!email) {
            state.entries = [];
            return;
        }

        const data = localStorage.getItem(`intakeEntries_${email}`);
        state.entries = data ? JSON.parse(data) : [];
    },
}

});

export const { addIntake, deleteIntake, resetIntake, loadUserEntries } = intakeSlice.actions;

export default intakeSlice.reducer;
