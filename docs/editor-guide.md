# Editor guide

Friday, December 11, 2026.

A content manager or an owner can publish a city page. A moderator cannot. A new hire can publish a city page and change a title without a developer.

## Publish a city page

Sign in to the admin. Open Cities. Create a city or open an existing city. Enter the title. Enter the slug. The public address is a slash followed by the slug. Write the body. Fill the SEO block. Set Status to Published. Save.

Publishing needs a title, an H1, and a body. The admin says: Add a title, an H1, and a body before publishing.

## Change a title

Open the city. Change the title. Save. The slug stays the same, so the public address does not change.

## SEO block

The SEO block has these fields: Page title, Meta description, Index, Canonical URL, H1, Image alt, Social title, Social description, and Include in sitemap.

Index is Index or Noindex. Include in sitemap starts checked.

## Change a slug

Open the city. Change the slug. Save. The previous address is stored as a 301 to the new address.

A change from /glendale to /glendale-ca stores a row from /glendale to /glendale-ca with status 301. Open Redirects in the admin to see that row. The row shows the old path, the new path, and 301.

## Screenshots

Screenshots come from staging. They show the city list, the city fields, the SEO block, and the redirect row.
