import { convertFileToBase64 } from '@/utils/file'
import { useState, useEffect, useCallback } from 'react'

declare global {
  interface Window {
    chrome?: {
      storage?: {
        local?: {
          get: (keys: string | string[]) => Promise<Record<string, any>>
          set: (items: Record<string, any>) => Promise<void>
        }
        onChanged?: {
          addListener: (callback: (changes: any, areaName: string) => void) => void
          removeListener: (callback: (changes: any, areaName: string) => void) => void
        }
      }
    }
  }
}

type StorageType = 'local' | 'chrome'

interface UseStorageOptions<T> {
  fallbackType?: StorageType
  /** Thao tác phụ sau khi lưu thành công */
  onSaveSuccess?: (value: T) => void
}

export function useStorage<T>(key: string, initialValue: T, options: UseStorageOptions<T> = {}) {
  const [storedValue, setStoredValue] = useState<T>(initialValue)
  const [isLoading, setIsLoading] = useState(true)

  // 1. Kiểm tra môi trường xem có chrome extension API không
  const isChromeExtension = typeof window !== 'undefined' && !!window.chrome?.storage?.local

  // 2. Load dữ liệu ban đầu
  useEffect(() => {
    const loadValue = async () => {
      setIsLoading(true)
      try {
        if (isChromeExtension) {
          // Chrome storage xử lý async và tự serialize/deserialize JSON
          const result = await chrome.storage.local.get(key)
          if (result[key] !== undefined) {
            setStoredValue(result[key])
          }
        } else {
          // LocalStorage xử lý sync và cần JSON stringify
          const item = window.localStorage.getItem(key)
          if (item !== null) {
            setStoredValue(JSON.parse(item))
          }
        }
      } catch (error) {
        console.error(`[useStorage] Error loading key "${key}":`, error)
      } finally {
        setIsLoading(false)
      }
    }

    loadValue()
  }, [key, isChromeExtension])

  // 3. Hàm lưu dữ liệu
  const setValue = useCallback(
    async (value: T | ((val: T) => T)) => {
      try {
        // Hỗ trợ functional updates giống useState
        const valueToStore = value instanceof Function ? value(storedValue) : value

        // Cập nhật state trước (Optimistic UI)
        setStoredValue(valueToStore)

        console.log(`[useStorage] Saving key "${key}" with value:`, valueToStore, isChromeExtension)
        if (isChromeExtension) {
          await chrome.storage.local.set({ [key]: valueToStore })
        } else {
          console.log(`[useStorage] Saving to localStorage key "${key}" with value:`)
          window.localStorage.setItem(key, JSON.stringify(valueToStore))
        }

        options.onSaveSuccess?.(valueToStore)
      } catch (error) {
        console.error(`[useStorage] Error setting key "${key}":`, error)
      }
    },
    [key, storedValue, isChromeExtension, options]
  )

  // 4. Lắng nghe thay đổi từ các tab/context khác để sync UI (Real-time)
  useEffect(() => {
    const handleStorageChange = (changes: any, areaName: string) => {
      if (areaName === 'local' && changes[key]) {
        setStoredValue(changes[key].newValue)
      }
    }

    const handleWindowStorage = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        setStoredValue(JSON.parse(e.newValue))
      }
    }

    if (isChromeExtension) {
      chrome.storage.onChanged.addListener(handleStorageChange)
      return () => chrome.storage.onChanged.removeListener(handleStorageChange)
    } else {
      window.addEventListener('storage', handleWindowStorage)
      return () => window.removeEventListener('storage', handleWindowStorage)
    }
  }, [key, isChromeExtension])

  return [storedValue, setValue, isLoading] as const
}
