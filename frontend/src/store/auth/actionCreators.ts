import type { Dispatch } from "@reduxjs/toolkit"
import api from "../../api"
import type { ILoginRequest, ILoginResponse } from "../../api/auth/types"
import { loginStart, loginSucess, loginFailure, logoutSuccess, loadProfileStart, loadProfileFailure, loadProfileSucess } from "./authReducer"
// import { history } from '../../utils/history'
// import { store } from ".."
// import { AxiosPromise } from "axios"
// import { isTokenExpired } from "../../utils/jwt"

export const loginUser =
  (data: ILoginRequest) =>
    async (dispatch: Dispatch<any>): Promise<void> => {
      try {
        dispatch(loginStart());

        const res: ILoginResponse = await api.auth.login(data);
        console.log('res: ', res);

        dispatch(loginSucess(res.accessToken))
        // dispatch(getProfile())

      } catch (e: any) {
        console.error(e)
        dispatch(loginFailure(e.message))
        throw e; // Передаем ошибку дальше для отлова в компоненте
      }
    }

/* export const registerUser =
  (data: IRegisterRequest) =>
    async (dispatch: Dispatch<any>): Promise<void> => {
      try {
        dispatch(loginStart());

        const res: IRegisterResponse = await api.auth.register(data);
        console.log('res: ', res);

        dispatch(loginSucess(res.accessToken))
        // dispatch(getProfile())

      } catch (e: any) {
        console.error(e)
        dispatch(loginFailure(e.message))
        throw e; // Передаем ошибку дальше для отлова в компоненте
      }
    } */


/* export const logoutUser =
  () =>
  async (dispatch: Dispatch): Promise<void> => {
      try {
        await api.auth.logout()

        dispatch(logoutSuccess())

        history.push('/')
      } catch (e) {
          console.error(e)
      }
  }

export const getProfile = () =>
  async (dispatch: Dispatch<any>): Promise<void> => {
    try {
      dispatch(loadProfileStart())

      const res = await api.auth.getProfile()

      dispatch(loadProfileSucess(res.data))
    } catch (e: any) {
      console.error(e)

      dispatch(loadProfileFailure(e.message))
    }
  }

// переменная для хранения запроса токена (для избежания race condition)
let refreshTokenRequest: AxiosPromise<ILoginResponse> | null = null

export const getAccessToken =
    () =>
    async (dispatch: Dispatch<any>): Promise<string | null> => {
        try {
            const accessToken = store.getState().auth.authData.accessToken

            if (!accessToken || isTokenExpired(accessToken)) {
              if (refreshTokenRequest === null) {
                  refreshTokenRequest = api.auth.refreshToken()
              }

              const res = await refreshTokenRequest
              refreshTokenRequest = null

              dispatch(loginSucess(res.data.accessToken))

              return res.data.accessToken
            }
            
            return accessToken
        } catch (e) {
            console.error(e)

            return null
        }
    } */