import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/authApi';
import { tasksApi } from '../features/tasks/tasksApi';
import authReducer from '../features/auth/authSlice';
import { userApi } from '../features/auth/userApi';

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(tasksApi.middleware)
      .concat(userApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
