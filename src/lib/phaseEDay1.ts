import { drupalExportOnHand, inventoryDrupalExport } from '@/lib/drupalInventory'
import { migratedListingDraft, migratedListingSearchable } from '@/lib/migratedListing'
import { loadMigratedRows, searchRowsFromImport } from '@/lib/migrationLoad'
import { phaseEHostCheck } from '@/lib/phaseEHost'
import { importLogCount } from '@/lib/phaseEImportLog'
import { phaseDReviewAccepted, phaseDReviewRecord } from '@/lib/phaseEReviewGate'
import { phaseEEditorWalk } from '@/lib/phaseEWalk'

export function phaseEDay1Check() {
  const host = phaseEHostCheck()
  const inventory = inventoryDrupalExport(drupalExportOnHand)
  const draft = migratedListingDraft({ title: 'Imported office', slug: 'imported-office' })
  const load = loadMigratedRows({
    exportPresent: inventory.present,
    reviewAccepted: phaseDReviewAccepted(),
    rows: inventory.listings,
  })
  const walk = phaseEEditorWalk()
  return {
    home: host.home,
    admin: host.admin,
    passwordKept: host.passwordKept,
    reviewAccepted: phaseDReviewAccepted(),
    corrections: phaseDReviewRecord.corrections.length,
    exportPresent: inventory.present,
    nodes: inventory.nodes,
    users: inventory.users,
    files: inventory.files,
    aliases: inventory.aliases,
    listings: inventory.listings,
    publicUrls: inventory.publicUrls,
    searchable: migratedListingSearchable(draft),
    loaded: load.loaded,
    searchRows: searchRowsFromImport().length,
    log: importLogCount(),
    city: walk.city,
    listing: walk.listing,
    map: walk.map,
    stops: walk.stops.length,
  }
}
