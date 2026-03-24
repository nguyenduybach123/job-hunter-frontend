// Core
import baseConfig from '../../configs/base'
import Axios, { AxiosError, AxiosRequestConfig } from 'axios'

// Instance
export const AXIOS_INSTANCE = Axios.create({
  baseURL: baseConfig.backendCoreDomain
})


// Core instance
export const coreInstance = <T>(config: AxiosRequestConfig, options?: AxiosRequestConfig): Promise<T> => {
  const source = Axios.CancelToken.source()
  const promise = AXIOS_INSTANCE({
    ...config,
    ...options
  }).then(({ data, status }) => {
    return data instanceof Blob ? data : { ...data, statusCode: status }
  })

  // @ts-expect-error not exist cancel
  promise.cancel = () => {
    source.cancel('Query was cancelled')
  }
  return promise
}

export type ErrorType<Error> = AxiosError<Error>

export type BodyType<BodyData> = BodyData
// next
