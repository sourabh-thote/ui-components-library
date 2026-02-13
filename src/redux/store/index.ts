import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import { rootReducer } from '../rootReducer';
import { baseAPI } from '../services';

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, //  necessary for RTK Query -> RTK uses AbortController to cancel requests, which is not serializable
    }).concat(baseAPI.middleware),
});

//* This is optional, but recommended for a better user experience.
//* If you're using RTK Query, you can enable automatic re-fetching when the app regains focus or reconnects:
setupListeners(store.dispatch);

// Infer types for use in components
export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
