export function hasDomain(url: string, domainPart: string): boolean {
  return url.toLowerCase().includes(domainPart.toLowerCase())
}
