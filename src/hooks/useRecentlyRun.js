import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'recently-run-agents'
const MAX_ITEMS = 8

function read() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function write(list) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    /* quota / disabled storage — ignore */
  }
}

export function useRecentlyRun() {
  const [recentlyRun, setRecentlyRun] = useState([])

  useEffect(() => {
    setRecentlyRun(read())
  }, [])

  const markRun = useCallback((agentId) => {
    setRecentlyRun((prev) => {
      const filtered = prev.filter((entry) => entry.id !== agentId)
      const next = [{ id: agentId, at: Date.now() }, ...filtered].slice(0, MAX_ITEMS)
      write(next)
      return next
    })
  }, [])

  const clearRun = useCallback(() => {
    setRecentlyRun([])
    write([])
  }, [])

  return { recentlyRun, markRun, clearRun }
}
