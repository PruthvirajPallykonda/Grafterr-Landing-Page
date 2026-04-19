let cachedContent = null

function simulateDelay() {
  const delay = Math.floor(Math.random() * 501) + 1000
  return new Promise((resolve) => setTimeout(resolve, delay))
}

async function loadContent() {
  if (cachedContent) return cachedContent

  const response = await fetch('/content.json')
  if (!response.ok) {
    throw new Error('Failed to load content')
  }

  cachedContent = await response.json()
  return cachedContent
}

async function mockFetch(selectContent) {
  await simulateDelay()
  const content = await loadContent()
  return selectContent(content)
}

export async function fetchHeroContent() {
  return mockFetch((content) => content.hero)
}

export async function fetchFeaturesContent() {
  return mockFetch((content) => content.featuresSection)
}

export async function fetchNavigation() {
  return mockFetch((content) => content.navigation)
}
