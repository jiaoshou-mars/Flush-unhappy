import type { FlushRecord } from './types'

export const storageKey = 'flush-unhappy-records'

export function saveRecord(record: FlushRecord) {
  const rawRecords = window.localStorage.getItem(storageKey)
  const records = rawRecords ? (JSON.parse(rawRecords) as FlushRecord[]) : []

  window.localStorage.setItem(storageKey, JSON.stringify([record, ...records].slice(0, 50)))
}
