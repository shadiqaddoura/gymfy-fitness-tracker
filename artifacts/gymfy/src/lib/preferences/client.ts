import {
  preferenceCookies,
  preferencesEndpoint,
  type Preferences,
} from './config';

/** Saves preferences and confirms that the browser accepted the cookies. */
export async function savePreferences(
  changes: Partial<Preferences>,
): Promise<boolean> {
  try {
    const response = await fetch(preferencesEndpoint, {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(changes),
    });
    if (!response.ok) return false;
  } catch {
    return false;
  }

  const stored = document.cookie.split('; ');
  return (Object.keys(changes) as (keyof Preferences)[]).every((key) =>
    stored.includes(`${preferenceCookies[key]}=${changes[key]}`),
  );
}
