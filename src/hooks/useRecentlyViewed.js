import { useState, useCallback } from 'react'

const KEY = 'aih-recently-viewed'
const MAX = 8

export function useRecentlyViewed() {
  const [viewed, setViewed] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(KEY) || '[]')
    } catch {
      return []
    }
  })

  const markViewed = useCallback((agentId) => {
    setViewed((prev) => {
      const updated = [agentId, ...prev.filter((id) => id !== agentId)].slice(0, MAX)
      try {
        sessionStorage.setItem(KEY, JSON.stringify(updated))
      } catch {}
      return updated
    })
  }, [])

  const clearViewed = useCallback(() => {
    setViewed([])
    try { sessionStorage.removeItem(KEY) } catch {}
  }, [])

  return { recentlyViewed: viewed, markViewed, clearViewed }
}
