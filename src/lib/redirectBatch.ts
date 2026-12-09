import { drupalExportOnHand, inventoryDrupalExport } from '@/lib/drupalInventory'
import { migrationRedirect, type MigrationRedirect } from '@/lib/migrationRedirect'
import { oldPublicPath } from '@/lib/oldPublicUrl'

export type OldPublicUrl = {
  url: string
  toPath: string
}

export function redirectsFromPublicUrls(present: boolean, urls: OldPublicUrl[]): MigrationRedirect[] {
  if (!present) return []
  return urls.flatMap((item) => {
    const fromPath = oldPublicPath(item.url)
    const row = fromPath ? migrationRedirect(fromPath, item.toPath) : null
    return row ? [row] : []
  })
}

export function redirectsFromExport(urls: OldPublicUrl[]) {
  const inventory = inventoryDrupalExport(drupalExportOnHand)
  return redirectsFromPublicUrls(inventory.present, urls)
}
