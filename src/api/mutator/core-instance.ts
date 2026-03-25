// Core
import baseConfig from '../../configs/base'
import Axios, { AxiosError, AxiosRequestConfig } from 'axios'

// Instance
export const AXIOS_INSTANCE = Axios.create({
  baseURL: baseConfig.backendCoreDomain
})

// Core instance
export const coreInstance = <T>(
  configOrUrl: AxiosRequestConfig | string, // Chấp nhận cả string hoặc object
  options?: AxiosRequestConfig
): Promise<T> => {
  const source = Axios.CancelToken.source()

  // Nếu là string thì đưa vào key 'url', nếu là object thì giữ nguyên
  const actualConfig =
    typeof configOrUrl === 'string' ? { url: configOrUrl, ...options } : { ...configOrUrl, ...options }

  const promise = AXIOS_INSTANCE({
    ...actualConfig,
    cancelToken: source.token // Đừng quên gán token nếu bạn muốn dùng tính năng cancel
  }).then(({ data, status }) => {
    return data instanceof Blob ? data : { ...data, statusCode: status }
  })

  // @ts-expect-error
  promise.cancel = () => {
    source.cancel('Query was cancelled')
  }
  return promise
}

export type ErrorType<Error> = AxiosError<Error>

export type BodyType<BodyData> = BodyData
// next
