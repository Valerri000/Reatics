import { drupalExportOnHand } from '@/lib/drupalInventory'
import { searchRowsFromImport } from '@/lib/migrationLoad'

export function stageDrupalRecords(exportPresent: boolean) {
  if (!exportPresent) return { staged: 0, loaded: searchRowsFromImport().length }
  return { staged: 0, loaded: searchRowsFromImport().length }
}

export function stageDrupalExport() {
  return stageDrupalRecords(drupalExportOnHand.present)
}
