export const filterItems = (items: string[], query: string): string[] => {
  const trimmedQuery = query.trim().toLowerCase()
  if (!trimmedQuery) {
    return [...items]
  }

  return items.filter((item) => item.toLowerCase().includes(trimmedQuery))
}
