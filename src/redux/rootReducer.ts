import { combineReducers } from '@reduxjs/toolkit';

import { baseAPI } from './services';

export const rootReducer = combineReducers({
  [baseAPI.reducerPath]: baseAPI.reducer,
});

export type RootReducer = typeof rootReducer;
export default rootReducer;
