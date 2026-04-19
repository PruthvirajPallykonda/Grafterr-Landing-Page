import { useState, useEffect, useCallback } from 'react'

// Custom hook to fetch any data with loading + error states
function useContent(fetchFn) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFn()
      setData(result)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [fetchFn])

  useEffect(() => {
    load()
  }, [load])

  // retry re-runs the fetch
  function retry() {
    load()
  }

  return { data, loading, error, retry }
}

export default useContent
