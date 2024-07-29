import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

import { State } from '@/stores/basemodel'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface Action <T>{
  setSelectedData: (obj: State<T>['selectedData']) => void
  getList: (obj: { offset: number; limit: number }) => void
  getDetail: (id: string) => void
  create: (obj: T) => void
  update: (obj: T) => void
  delete: (id: string) => void
}

export async function getData<T>(url: string, set: (state: Partial<State<T>>) => void, get: () => State<T>): Promise<T> {
  set({ loading: true })

  return await fetch(
    url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    }
  )
    .then(async (res) => await res.json())
    .then((data) => {
      set({ success: true, data: data.data })
      return data.data
    })
    .catch((err) => {
      set({ error: true, errorData: err })
      throw err
    })
    .finally(() => set({ loading: false }))

}

export async function postData<T>(url: string, obj: T, set: (state: Partial<State<T>>) => void, get: () => State<T>): Promise<T> {
  set({ loading: true })

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(obj),
    })

    const data = await response.json()
    set({ loading: false, data: [...get().data, data.data] })
    return data.data
  } catch (err) {
    set({ loading: false, error: true, errorData: err })
    throw err
  }
}



export async function putData<T>(url: string, obj: T, set: (state: Partial<State<T>>) => void, get: () => State<T>): Promise<T> {
  set({ loading: true })

  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(obj),
    })

    const data = await response.json()
    const updatedDatasources = get().data.map((currData: any) =>
      currData.id === (obj as any).id ? data.data : currData,    )
    set({ loading: false, data: updatedDatasources })
    return data.data
  } catch (err) {
    set({ error: true, errorData: err })
    throw err
  } finally {
    set({ loading: false })
  }
}


export async function deleteData<T>(url: string, id: any, set: (state: Partial<State<T>>) => void, get: () => State<T>): Promise<T> {
    return await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      }
    })
      .then((_) => {
        const updatedDatasources = get().data.filter((datasource:any) => datasource.id !== id)
        set({ success: true, data: updatedDatasources })
        return updatedDatasources
      })
      .catch((err) => {
        set({ error: true, errorData: err })
        return err
      })
      .finally(() => set({ loading: false }))
  }
