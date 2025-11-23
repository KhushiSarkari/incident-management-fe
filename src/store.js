import { configureStore } from '@reduxjs/toolkit';
import userReducer from './store/userReducer';

export const store = configureStore({
    reducer: {
        user: userReducer
    },
})