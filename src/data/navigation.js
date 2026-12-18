export const navigationItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact', contact: true },
]

export const getSectionUrl = (sectionId) => {
  const homeUrl = import.meta.env.BASE_URL
  return sectionId === 'top' ? homeUrl : `${homeUrl}${sectionId}`
}

export const getSectionFromLocation = (
  pathname = window.location.pathname,
  hash = window.location.hash,
) => {
  const homeUrl = import.meta.env.BASE_URL
  const relativePath = pathname.startsWith(homeUrl)
    ? pathname.slice(homeUrl.length).replace(/^\/+|\/+$/g, '')
    : ''
  const pathSection = navigationItems.some((item) => item.id === relativePath) ? relativePath : null
  const hashSection = hash.slice(1)
  return pathSection || (navigationItems.some((item) => item.id === hashSection) ? hashSection : 'top')
}
