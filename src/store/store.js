import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import intakeReducer from "./intakeSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        intake: intakeReducer
    }
});

export default store;
