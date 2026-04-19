import { useState, useCallback, useEffect } from 'react'

// Custom hook to handle carousel navigation logic
function useCarousel(totalItems, itemsPerView) {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Max index we can slide to
  const maxIndex = Math.max(0, totalItems - itemsPerView)

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  function goNext() {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  function goPrev() {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const isAtStart = currentIndex === 0
  const isAtEnd = currentIndex >= maxIndex

  // Touch swipe support
  const [touchStartX, setTouchStartX] = useState(null)

  const handleTouchStart = useCallback((e) => {
    setTouchStartX(e.touches[0].clientX)
  }, [])

  const handleTouchEnd = useCallback(
    (e) => {
      if (touchStartX === null) return
      const diff = touchStartX - e.changedTouches[0].clientX
      if (diff > 50) goNext()
      if (diff < -50) goPrev()
      setTouchStartX(null)
    },
    [touchStartX, currentIndex, maxIndex]
  )

  return {
    currentIndex,
    goNext,
    goPrev,
    isAtStart,
    isAtEnd,
    handleTouchStart,
    handleTouchEnd,
  }
}

export default useCarousel
