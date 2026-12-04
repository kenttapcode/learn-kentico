import type { Manifest } from '../../types/content'

export async function loadManifest(signal: AbortSignal): Promise<Manifest> {
  const response = await fetch(
    import.meta.env.BASE_URL + 'content/manifest.json',
    { signal },
  )
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json() as Promise<Manifest>
}
