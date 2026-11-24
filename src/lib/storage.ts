// sessionStorage can throw in some privacy modes; treat that as "no saved state".
export function getSession(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setSession(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* ignore: state simply will not persist */
  }
}
