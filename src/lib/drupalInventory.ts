export type DrupalExportCounts = {
  present: boolean
  nodes: number
  users: number
  files: number
  aliases: number
  listings: number
  publicUrls: number
}

export const drupalExportOnHand: DrupalExportCounts = {
  present: false,
  nodes: 0,
  users: 0,
  files: 0,
  aliases: 0,
  listings: 0,
  publicUrls: 0,
}

export function inventoryDrupalExport(source: DrupalExportCounts): DrupalExportCounts {
  if (!source.present) {
    return {
      present: false,
      nodes: 0,
      users: 0,
      files: 0,
      aliases: 0,
      listings: 0,
      publicUrls: 0,
    }
  }
  return {
    present: true,
    nodes: source.nodes,
    users: source.users,
    files: source.files,
    aliases: source.aliases,
    listings: source.listings,
    publicUrls: source.publicUrls,
  }
}
