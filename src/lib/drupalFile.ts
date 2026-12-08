export function mapDrupalFile(input: { filename: string }) {
  const filename = (input.filename.split('/').pop() || '').trim()
  return {
    collection: 'media' as const,
    filename,
    url: filename ? `/media/${filename}` : '',
  }
}
