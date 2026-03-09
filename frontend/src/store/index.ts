import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../store/auth/authReducer'
import { useDispatch } from 'react-redux'

import logger from 'redux-logger'

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(...(import.meta.env.PROD ? [logger] : [])),
})


export type IRootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch // Export a hook that can be reused to resolve types