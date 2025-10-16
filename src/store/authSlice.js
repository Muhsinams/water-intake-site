import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: JSON.parse(localStorage.getItem("user")) || null,
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
            localStorage.setItem("user", JSON.stringify(action.payload));
        },
       removeUser: (state) => {
    state.user = null;
    localStorage.removeItem("user");
    // Optional: clear Redux intake state
    window.location.reload(); // refresh to reset intake state too
},

    },
});

export const { setUser, removeUser } = authSlice.actions;
export default authSlice.reducer;