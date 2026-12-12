# Story map

Which tickets make up each story.

| Story | Title | Release | Back end | Front end |
|---|---|---|---|---|
| S01 | Car detail page: full car details | v3 | S01-BE | S01-FE |
| S02 | Car detail page: photo gallery | v3 | - | S02-FE |
| S03 | Car detail page: contact the owner | v3 | - | S03-FE |
| S04 | Car detail page: similar cars | v3 | S04-BE | S04-FE |
| S05 | Friendly 404 for unknown cars and pages | v3 | - | S05-FE |
| S06 | Car detail page: SEO, breadcrumbs and sitemap | v3 | S06-BE | S06-FE |
| S10 | Share one listing layout and one set of price choices | v4 | S10-BE | S10-FE |
| S07 | Cars for rent page | v4 | S07-BE | S07-FE |
| S08 | Rental filters | v4 | S08-BE | S08-FE |
| S09 | Rental details on the car page | v4 | S09-BE | S09-FE |
| S15 | Real database replaces the sample data | v5 | S15-BE1, S15-BE2 | S15-FE |
| S16 | Newest first means most recently listed | v5 | S16-BE | - |
| S11 | Sign up | v6 | S11-BE | S11-FE |
| S12 | Log in, log out and protected pages | v6 | S12-BE | S12-FE |
| S13 | Reset a forgotten password | v6 | S13-BE | S13-FE |
| S14 | "List your car" is never a dead end | v6 | - | S14-FE |
| S17 | Dashboard: my listings | v7 | S17-BE | S17-FE |
| S18 | Dashboard: add a car | v7 | S18-BE | S18-FE |
| S19 | Dashboard: edit a listing | v7 | S19-BE | S19-FE |
| S20 | Dashboard: pause, mark sold and delete | v7 | S20-BE | S20-FE |
| S21 | Upload and manage photos | v8 | S21-BE1, S21-BE2 | S21-FE1, S21-FE2 |
| S22 | Send an enquiry to the owner | v8 | S22-BE | S22-FE |
| S23 | Dashboard: enquiries inbox | v8 | S23-BE | S23-FE |
| S24 | Protect the owner's phone number | v8 | S24-BE | S24-FE |
| S25 | About and Contact pages | v9 | S25-BE | S25-FE |
| S26 | Admin area | v9 | S26-BE1, S26-BE2 | S26-FE |
| S27 | Report a listing | v9 | S27-BE | S27-FE |
| S28 | Performance pass for slow mobile connections | v9 | S28-BE | S28-FE |
| S29 | Privacy policy, terms and safety tips | v9 | S29-BE | S29-FE |

## Definition of done (every ticket)

- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them
