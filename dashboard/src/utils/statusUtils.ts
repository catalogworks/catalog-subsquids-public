export const compactHash = (
  hash: string,
  headLength = 6,
  tailLength = 3,
  delimiter = '...'
): string => {
  if (hash.length <= headLength + tailLength) {
    return hash
  }
  const head = hash.slice(0, headLength)
  const tail = hash.slice(-tailLength)
  return `${head}${delimiter}${tail}`
}

export const getRefreshMesage = (messages: string[]): string => {
  const randomIndex = Math.floor(Math.random() * messages.length)
  return messages[randomIndex]
}
