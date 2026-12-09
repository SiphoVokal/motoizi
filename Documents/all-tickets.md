# Motoizi tickets

29 user stories, ordered by release. Each ticket is one GitHub issue.

| Ticket | Release | Priority | Size | Title |
|---|---|---|---|---|
| S01 | v3 | must | M | Car detail page: full car details |
| S02 | v3 | must | M | Car detail page: photo gallery |
| S03 | v3 | must | M | Car detail page: contact the owner |
| S04 | v3 | should | S | Car detail page: similar cars |
| S05 | v3 | must | S | Friendly 404 for unknown cars and pages |
| S06 | v3 | must | M | Car detail page: SEO, breadcrumbs and sitemap |
| S10 | v4 | must | M | Share one listing layout and one set of price choices |
| S07 | v4 | must | M | Cars for rent page |
| S08 | v4 | must | S | Rental filters |
| S09 | v4 | must | M | Rental details on the car page |
| S15 | v5 | must | L | Real database replaces the sample data |
| S16 | v5 | must | S | Newest first means most recently listed |
| S11 | v6 | must | M | Sign up |
| S12 | v6 | must | M | Log in, log out and protected pages |
| S13 | v6 | must | M | Reset a forgotten password |
| S14 | v6 | must | S | "List your car" is never a dead end |
| S17 | v7 | must | M | Dashboard: my listings |
| S18 | v7 | must | L | Dashboard: add a car |
| S19 | v7 | must | M | Dashboard: edit a listing |
| S20 | v7 | must | M | Dashboard: pause, mark sold and delete |
| S21 | v8 | must | L | Upload and manage photos |
| S22 | v8 | must | M | Send an enquiry to the owner |
| S23 | v8 | must | M | Dashboard: enquiries inbox |
| S24 | v8 | should | S | Protect the owner's phone number |
| S25 | v9 | must | S | About and Contact pages |
| S26 | v9 | must | L | Admin area |
| S27 | v9 | must | S | Report a listing |
| S28 | v9 | must | M | Performance pass for slow mobile connections |
| S29 | v9 | must | M | Privacy policy, terms and safety tips |

---

# S01: Car detail page: full car details

## User story
As a buyer, I want to open a car from any card and see its full details, so I can decide whether to enquire.

**Release:** v3 - Car detail page  
**Epic:** Car detail  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DET-01, FR-DET-02  
**Depends on:** None

## Acceptance criteria
- [ ] Every car card links to /cars/[slug] and the page loads for both sale and rental cars
- [ ] Page shows title (year, make, model), price (per day for rentals), mileage, location, body type, transmission, fuel, description and date listed
- [ ] Layout works at 360 px with no sideways scrolling
- [ ] The slug is unique, and the rule that it never changes when edited is written in a code comment

## Suggested tasks
- [ ] Add description and listedAt to the Car type and sample data
- [ ] Add getCarBySlug() to lib/cars.ts
- [ ] Create app/cars/[slug]/page.tsx (remember params is a Promise in Next.js 15)
- [ ] Build a small specs list component using the existing formatPrice and formatMileage helpers

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S02: Car detail page: photo gallery

## User story
As a buyer, I want a photo gallery, so I can see the car's condition.

**Release:** v3 - Car detail page  
**Epic:** Car detail  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DET-03, FR-PHO-05  
**Depends on:** S01

## Acceptance criteria
- [ ] Gallery can be swiped on mobile and used with a keyboard on desktop
- [ ] Shows a placeholder when the car has no photos
- [ ] Every image has alt text
- [ ] Gallery accepts a list of photos so real uploads (S21) plug in without changes

## Suggested tasks
- [ ] Build a Gallery component with CSS scroll-snap (no extra library)
- [ ] Add dots or thumbnails to show position
- [ ] Add the placeholder state
- [ ] Use fixed image dimensions so the layout does not jump

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S03: Car detail page: contact the owner

## User story
As a buyer, I want to contact the seller, so I can ask questions or arrange a viewing.

**Release:** v3 - Car detail page  
**Epic:** Car detail  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DET-04, FR-ENQ-01  
**Depends on:** S01, decision D-4

## Acceptance criteria
- [ ] A contact panel is visible without scrolling on a 360 px phone
- [ ] On mobile a sticky "Contact owner" bar stays on screen; on desktop it is a card beside the details
- [ ] The button leads to the enquiry form (built in S22); until then it points to a clear placeholder
- [ ] Decision D-4 (enquiry form only, or phone and WhatsApp too) is recorded in the README

## Suggested tasks
- [ ] Create a ContactPanel component
- [ ] Add the sticky mobile bar
- [ ] Agree decision D-4 with the project owner before building

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S04: Car detail page: similar cars

## User story
As a buyer, I want to see similar cars, so I can keep browsing.

**Release:** v3 - Car detail page  
**Epic:** Car detail  
**Priority:** Should  
**Size:** S  
**Requirements:** FR-DET-05  
**Depends on:** S01

## Acceptance criteria
- [ ] Shows 3 to 4 cars of the same make or body type and the same listing type
- [ ] Never shows the car being viewed
- [ ] The section is hidden when there are no similar cars
- [ ] Uses the existing CarCard component

## Suggested tasks
- [ ] Add getSimilarCars(car) to lib/cars.ts
- [ ] Add a SimilarCars section to the detail page

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S05: Friendly 404 for unknown cars and pages

## User story
As a visitor, I want a clear 404 for a car that no longer exists, so I'm not left on a broken page.

**Release:** v3 - Car detail page  
**Epic:** Car detail  
**Priority:** Must  
**Size:** S  
**Requirements:** FR-NAV-05, FR-DET-06  
**Depends on:** S01

## Acceptance criteria
- [ ] An unknown slug returns an HTTP 404 (checked with curl) and shows the custom page
- [ ] The 404 page has a search box and links to Cars for sale and Cars for rent
- [ ] The 404 page is marked noindex

## Suggested tasks
- [ ] Call notFound() in the detail page when getCarBySlug returns nothing
- [ ] Create app/not-found.tsx
- [ ] Reuse the home page SearchBox

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S06: Car detail page: SEO, breadcrumbs and sitemap

## User story
As the site owner, I want each car page to have its own SEO data, so Google can show price and details.

**Release:** v3 - Car detail page  
**Epic:** Car detail  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DET-07, FR-DET-08, FR-DET-09, FR-NAV-04, FR-SEO-02, FR-SEO-04, FR-SEO-05  
**Depends on:** S01

## Acceptance criteria
- [ ] Each car page has a unique title, description and canonical URL
- [ ] Open Graph tags are present (main photo once photos exist)
- [ ] JSON-LD for Vehicle with Offer, plus BreadcrumbList, matches the visible content
- [ ] Breadcrumbs are shown (Home > Cars for sale > Make > car)
- [ ] All active cars are listed in sitemap.xml
- [ ] Filter combinations other than make do not create indexable duplicates (canonical to the base or make page)

## Suggested tasks
- [ ] Add generateMetadata to the detail page
- [ ] Create a small JsonLd component
- [ ] Create a Breadcrumbs component
- [ ] Update app/sitemap.ts to include every car
- [ ] Check the JSON-LD with Google's Rich Results Test

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S10: Share one listing layout and one set of price choices

## User story
As a developer, I want the sale and rental listing pages to share one layout and one set of price choices, so the code stays simple.

**Release:** v4 - Cars for rent  
**Epic:** Rentals  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-RNT-03, NFR-MNT-03  
**Depends on:** None. Do this first in v4

## Acceptance criteria
- [ ] The max-price choices are defined in one place and imported by SearchBox and CarFilters (closes D-05)
- [ ] /cars-for-sale looks and behaves exactly as before
- [ ] Sale and rent price choices are separate lists in the same file

## Suggested tasks
- [ ] Move price options to lib/ (for example lib/filter-options.ts)
- [ ] Extract the shared listing page layout from app/cars-for-sale/page.tsx
- [ ] Re-test the filter URLs from the handoff (make, body, maxPrice, page=-3)

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S07: Cars for rent page

## User story
As a renter, I want to browse cars available to rent, so I can find one for my dates.

**Release:** v4 - Cars for rent  
**Epic:** Rentals  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-RNT-01, FR-RNT-05, FR-RNT-06, FR-NAV-06  
**Depends on:** S10

## Acceptance criteria
- [ ] /cars-for-rent shows rental cars with the same cards, count and pagination as the sale page, priced per day
- [ ] Header, footer, home page "View all" and the Rent tab now reach working pages
- [ ] Per-make title, heading, description and canonical, like the sale page
- [ ] The page is in sitemap.xml (closes D-02)

## Suggested tasks
- [ ] Create app/cars-for-rent/page.tsx using the shared layout from S10
- [ ] Point the Rent tab in SearchBox to /cars-for-rent
- [ ] Show "per day" on rental cards

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S08: Rental filters

## User story
As a renter, I want to filter by price per day, make, body type, transmission and fuel, so I only see suitable cars.

**Release:** v4 - Cars for rent  
**Epic:** Rentals  
**Priority:** Must  
**Size:** S  
**Requirements:** FR-RNT-02, FR-SRC-02  
**Depends on:** S07, S10

## Acceptance criteria
- [ ] Max price per day has its own choices (for example R400, R600, R900, R1 200, R1 500+)
- [ ] All filters live in the URL and work without JavaScript
- [ ] Empty state with Clear all filters works on the rent page

## Suggested tasks
- [ ] Add the per-day choices from S10 to CarFilters when listingType is rent
- [ ] Test with a URL such as /cars-for-rent?maxPrice=600&transmission=Manual

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S09: Rental details on the car page

## User story
As a renter, I want a rental detail page with daily price, rental terms and deposit, so I know the conditions before I get in touch.

**Release:** v4 - Cars for rent  
**Epic:** Rentals  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-RNT-04  
**Depends on:** S01

## Acceptance criteria
- [ ] Rental cars show price per day, deposit, minimum rental days, kilometre allowance per day, pick-up location and short rental terms
- [ ] Sale cars do not show rental fields
- [ ] Sample data for the 4 rental cars includes the new fields

## Suggested tasks
- [ ] Add optional rental fields to the Car type
- [ ] Update lib/cars.ts sample data
- [ ] Add a RentalTerms section to the detail page

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S15: Real database replaces the sample data

## User story
As a developer, I want the sample data replaced by a real database, so listings survive restarts and real users can add to them.

**Release:** v5 - Database  
**Epic:** Database  
**Priority:** Must  
**Size:** L  
**Requirements:** FR-DB-01 to FR-DB-06, NFR-PERF-05  
**Depends on:** S01 to S10 done; decisions D-1, D-6

## Acceptance criteria
- [ ] Users, cars, photos, enquiries, reports, password-reset tokens and audit log tables exist, created by versioned migrations
- [ ] All existing pages read from the database and look the same as before
- [ ] A seed script loads the 16 sample cars (development only)
- [ ] Pages contain no query code; access is through small functions in lib/
- [ ] Indexes exist on the filtered and sorted columns
- [ ] Location is split into province and city; rental price semantics are clear (closes D-07 and D-08)
- [ ] .env.example and README explain the setup

## Suggested tasks
- [ ] Agree decision D-1 (database) and D-6 (hosting)
- [ ] Write the schema from SRS section 6.1
- [ ] Move filterCars, sortCars and paginate into database queries (no loading every car)
- [ ] Write the seed script from lib/cars.ts
- [ ] Re-run the handoff test URLs and compare results

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S16: Newest first means most recently listed

## User story
As a buyer, I want "newest first" to mean most recently listed, so fresh cars appear at the top.

**Release:** v5 - Database  
**Epic:** Database  
**Priority:** Must  
**Size:** S  
**Requirements:** FR-SRC-08  
**Depends on:** S15

## Acceptance criteria
- [ ] Newest first orders by listedAt, not model year (closes D-06)
- [ ] Seed data has varied listedAt dates so the order can be tested
- [ ] A test proves a newer listing of an older car appears first

## Suggested tasks
- [ ] Change the newest sort in the query
- [ ] Add listedAt to the seed script
- [ ] Update the sort label comment in lib/search.ts

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S11: Sign up

## User story
As an owner, I want to sign up with email and password, so I can list my cars.

**Release:** v6 - Accounts  
**Epic:** Accounts  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-AUTH-01, FR-AUTH-02, FR-AUTH-05  
**Depends on:** S15, decisions D-2, D-7

## Acceptance criteria
- [ ] Form collects name, email, password (at least 8 characters) and optional phone
- [ ] Field-level error messages in plain English; duplicate email is rejected clearly
- [ ] Passwords are stored only as salted argon2id or bcrypt hashes
- [ ] A verification email is sent (Should); the first listing cannot go live until verified
- [ ] Consent to Terms and Privacy policy is recorded

## Suggested tasks
- [ ] Agree decisions D-2 (login method) and D-7 (email provider)
- [ ] Create /signup with server-side validation
- [ ] Create the user record and send the verification email

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S12: Log in, log out and protected pages

## User story
As an owner, I want to log in and out, so my account stays secure.

**Release:** v6 - Accounts  
**Epic:** Accounts  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-AUTH-03, FR-AUTH-06, FR-AUTH-08, FR-AUTH-09, FR-SEO-03  
**Depends on:** S11

## Acceptance criteria
- [ ] Session uses a secure, HttpOnly, SameSite cookie and expires after inactivity
- [ ] Header shows Log in or My account (with Log out) depending on state
- [ ] Repeated failed logins are rate limited per account and per IP
- [ ] /dashboard and /admin redirect logged-out users to login, then return them
- [ ] robots.txt blocks /dashboard, /admin, /api and account pages
- [ ] Two roles exist (owner, admin) and are checked on the server

## Suggested tasks
- [ ] Create /login and the logout action
- [ ] Add a small getCurrentUser() helper in lib/
- [ ] Add route protection and the role check
- [ ] Update the Header component

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S13: Reset a forgotten password

## User story
As an owner, I want to reset a forgotten password, so I'm not locked out.

**Release:** v6 - Accounts  
**Epic:** Accounts  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-AUTH-04  
**Depends on:** S11

## Acceptance criteria
- [ ] A reset link is emailed and works once only
- [ ] The link expires after 1 hour
- [ ] The page never reveals whether an email has an account
- [ ] Resetting signs out other sessions

## Suggested tasks
- [ ] Create /forgot-password and /reset-password
- [ ] Store only a hash of the token
- [ ] Write the reset email template

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S14: "List your car" is never a dead end

## User story
As a visitor, I want "List your car" to take me to sign-up or my dashboard, so the button is never a dead end.

**Release:** v6 - Accounts  
**Epic:** Accounts  
**Priority:** Must  
**Size:** S  
**Requirements:** FR-AUTH-07  
**Depends on:** S12, S17

## Acceptance criteria
- [ ] Logged-out visitors go to /signup and, after signing up, to the dashboard
- [ ] Logged-in owners go straight to /dashboard
- [ ] Applies to the header, hero, owner call-to-action and footer buttons

## Suggested tasks
- [ ] Find every "List your car" link in components/ and app/
- [ ] Route by auth state

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S17: Dashboard: my listings

## User story
As an owner, I want to see all my listings in one place, so I can manage them.

**Release:** v7 - Owner dashboard  
**Epic:** Dashboard  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DSH-01, FR-DSH-02  
**Depends on:** S12

## Acceptance criteria
- [ ] /dashboard lists only the logged-in owner's cars with photo, title, price, status, date listed and enquiry count
- [ ] A new owner sees an empty state with an "Add your first car" button
- [ ] Works at 360 px (cards, not a wide table, on mobile)

## Suggested tasks
- [ ] Create app/dashboard/page.tsx
- [ ] Add getCarsByOwner() to lib/
- [ ] Build a status chip component (active, paused, sold)

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S18: Dashboard: add a car

## User story
As an owner, I want to add a car for sale or for rent, so buyers and renters can find it.

**Release:** v7 - Owner dashboard  
**Epic:** Dashboard  
**Priority:** Must  
**Size:** L  
**Requirements:** FR-DSH-03, FR-DSH-04, FR-DSH-05, FR-SRC-10  
**Depends on:** S17, S15, decision D-8

## Acceptance criteria
- [ ] Form collects sale or rent, make, model, year, price, mileage, province and city, body type, transmission, fuel, description, and rental terms when renting
- [ ] Validation follows SRS section 6.2 in the browser and on the server, with field-level messages
- [ ] The slug is created from year, make and model, with a short suffix if it is taken
- [ ] The new car appears on the public pages and has its own URL
- [ ] A clear success message is shown
- [ ] Decision D-8 (live at once, or admin approval first) is recorded

## Suggested tasks
- [ ] Create /dashboard/cars/new
- [ ] Write validation functions in lib/ with tests
- [ ] Write createCar() and slug creation
- [ ] Use correct mobile keyboards (numeric price, etc.)

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S19: Dashboard: edit a listing

## User story
As an owner, I want to edit a listing, so I can fix mistakes or change the price.

**Release:** v7 - Owner dashboard  
**Epic:** Dashboard  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DSH-06, FR-DSH-10  
**Depends on:** S18

## Acceptance criteria
- [ ] The form is prefilled and saving updates the public page straight away
- [ ] The slug does not change when the listing is edited
- [ ] Opening or changing another owner's listing returns 404 and writes nothing

## Suggested tasks
- [ ] Create /dashboard/cars/[id]/edit reusing the add form
- [ ] Check ownership in the page and in the save action

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S20: Dashboard: pause, mark sold and delete

## User story
As an owner, I want to pause or delete a listing, so sold or unavailable cars stop appearing.

**Release:** v7 - Owner dashboard  
**Epic:** Dashboard  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-DSH-07, FR-DSH-08, FR-DSH-09, FR-SRC-10  
**Depends on:** S18

## Acceptance criteria
- [ ] A paused listing disappears from search, the home page, similar cars and sitemap.xml, and its page returns 404
- [ ] Owner can unpause
- [ ] Owner can mark a listing sold or rented out (Should)
- [ ] Delete asks for confirmation and is soft: recoverable by an admin for 30 days
- [ ] Server checks ownership on every action

## Suggested tasks
- [ ] Add status changes to lib/
- [ ] Filter all public queries to active listings only
- [ ] Build a confirmation step inside the page (no browser popups)

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S21: Upload and manage photos

## User story
As an owner, I want to upload several photos and choose the main one, so my car looks its best.

**Release:** v8 - Photos and enquiries  
**Epic:** Photos and enquiries  
**Priority:** Must  
**Size:** L  
**Requirements:** FR-PHO-01 to FR-PHO-06  
**Depends on:** S18, S02, decision D-3

## Acceptance criteria
- [ ] Up to 10 photos per listing: JPEG, PNG or WebP, up to 8 MB each
- [ ] File type is checked by content, not extension
- [ ] Images are resized to several widths, converted to WebP or AVIF and have EXIF data (including GPS) removed
- [ ] Owner can choose the main photo, reorder and delete
- [ ] Alt text is generated from car details
- [ ] Cards, the gallery and Open Graph tags use the real photos; cars without photos keep the placeholder

## Suggested tasks
- [ ] Agree decision D-3 (photo storage)
- [ ] Create the upload endpoint with size and type limits
- [ ] Add image processing and storage
- [ ] Build the photo manager in the edit page
- [ ] Switch cards to next/image with lazy loading

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S22: Send an enquiry to the owner

## User story
As a buyer or renter, I want to send an enquiry to the owner, so I can ask about the car.

**Release:** v8 - Photos and enquiries  
**Epic:** Photos and enquiries  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-ENQ-01, FR-ENQ-02, FR-ENQ-03, FR-ENQ-04, NFR-SEC-05  
**Depends on:** S01, S15, decision D-7

## Acceptance criteria
- [ ] Form has name, email or phone, and a message prefilled with the car's name
- [ ] Hidden honeypot field and per-IP rate limiting stop spam; CAPTCHA only if abuse appears
- [ ] The enquiry is stored, the owner is emailed with a link to the listing, and the sender sees a confirmation
- [ ] The owner's email and phone are not exposed to the sender
- [ ] No HTML or links can be injected into the owner's email

## Suggested tasks
- [ ] Create the EnquiryForm component and server action
- [ ] Write the owner notification email
- [ ] Add rate limiting

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S23: Dashboard: enquiries inbox

## User story
As an owner, I want to see my enquiries in the dashboard, so I can follow up.

**Release:** v8 - Photos and enquiries  
**Epic:** Photos and enquiries  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-ENQ-05  
**Depends on:** S22, S17

## Acceptance criteria
- [ ] /dashboard/enquiries lists enquiries per car, newest first, with an unread marker
- [ ] Opening one marks it read
- [ ] The enquiry count on /dashboard matches the inbox
- [ ] Owners only see enquiries for their own cars

## Suggested tasks
- [ ] Create /dashboard/enquiries
- [ ] Add getEnquiriesByOwner() and a mark-read action

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S24: Protect the owner's phone number

## User story
As an owner, I want my phone number protected from scrapers, so I don't get spammed.

**Release:** v8 - Photos and enquiries  
**Epic:** Photos and enquiries  
**Priority:** Should  
**Size:** S  
**Requirements:** FR-ENQ-04, FR-ENQ-06, NFR-PRI-03  
**Depends on:** S22, S18

## Acceptance criteria
- [ ] Owner chooses whether to show a phone number (off by default)
- [ ] When shown, the number is revealed only after a click, with call and WhatsApp links
- [ ] The number is not in the page HTML before the click

## Suggested tasks
- [ ] Add a showPhone setting to the listing form
- [ ] Build a reveal action that returns the number on request
- [ ] Add a WhatsApp click-to-chat link

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S25: About and Contact pages

## User story
As a visitor, I want About and Contact pages, so I know who runs Motoizi.

**Release:** v9 - Admin, trust and launch  
**Epic:** Trust and polish  
**Priority:** Must  
**Size:** S  
**Requirements:** FR-CON-01, FR-NAV-07  
**Depends on:** S15

## Acceptance criteria
- [ ] /about and /contact exist with their own title, description and canonical URL
- [ ] The contact form emails Motoizi and is protected from spam
- [ ] Footer links and sitemap.xml include both pages (closes the last dead links in D-01)

## Suggested tasks
- [ ] Create the two pages and the contact form action
- [ ] Update the footer and sitemap

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S26: Admin area

## User story
As an admin, I want to review and remove listings or accounts, so the site stays trustworthy.

**Release:** v9 - Admin, trust and launch  
**Epic:** Trust and polish  
**Priority:** Must  
**Size:** L  
**Requirements:** FR-ADM-01 to FR-ADM-06  
**Depends on:** S12, S27

## Acceptance criteria
- [ ] /admin works only for the admin role, checked on the server
- [ ] Admin can search all listings and hide, unhide or delete them
- [ ] Admin can search users and suspend or delete them; a suspended user's listings are hidden
- [ ] A queue of reports lets admin mark each resolved with a note
- [ ] Every admin action is written to the audit log
- [ ] Simple counts are shown: users, active listings, enquiries per week (Should)

## Suggested tasks
- [ ] Create /admin, /admin/listings, /admin/users, /admin/reports
- [ ] Write the audit log helper and use it in every admin action

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S27: Report a listing

## User story
As a buyer, I want a report-listing button, so I can flag scams.

**Release:** v9 - Admin, trust and launch  
**Epic:** Trust and polish  
**Priority:** Must  
**Size:** S  
**Requirements:** FR-CON-04, FR-DET-10  
**Depends on:** S15, S01

## Acceptance criteria
- [ ] A "Report this listing" link on every car page opens a form with a reason and optional details
- [ ] Reports are stored, spam protected, and reach the admin queue
- [ ] The reporter sees a confirmation

## Suggested tasks
- [ ] Create ReportForm and the report action
- [ ] Add the Report table usage in lib/

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S28: Performance pass for slow mobile connections

## User story
As a visitor on a slow mobile connection, I want pages to load quickly, so I don't leave.

**Release:** v9 - Admin, trust and launch  
**Epic:** Trust and polish  
**Priority:** Must  
**Size:** M  
**Requirements:** NFR-PERF-01 to NFR-PERF-05, FR-PHO-05  
**Depends on:** S21

## Acceptance criteria
- [ ] Lighthouse mobile: performance 90 or more and SEO 95 or more on home, listing and detail pages
- [ ] LCP at most 2.5 s, CLS at most 0.1, INP at most 200 ms
- [ ] First load of a listing page is under 1.5 MB with images lazy-loaded
- [ ] Results are written in the README

## Suggested tasks
- [ ] Measure a baseline first
- [ ] Fix the largest problems: image sizes, fonts, unused JavaScript, slow queries
- [ ] Re-measure and record

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them

---

# S29: Privacy policy, terms and safety tips

## User story
As a visitor, I want privacy policy and terms pages, so the site meets legal requirements.

**Release:** v9 - Admin, trust and launch  
**Epic:** Trust and polish  
**Priority:** Must  
**Size:** M  
**Requirements:** FR-CON-01, FR-CON-02, FR-CON-03, FR-AUTH-10, NFR-PRI-01 to NFR-PRI-04  
**Depends on:** S11

## Acceptance criteria
- [ ] Privacy policy, Terms and Safety tips pages exist and are linked from the footer and the sign-up form
- [ ] A South African lawyer has reviewed the POPIA wording
- [ ] A named information officer and a breach-notification process are written down
- [ ] Account deletion (user data removed within 30 days) is available

## Suggested tasks
- [ ] Draft the three pages
- [ ] Send the policy and terms for legal review
- [ ] Add a delete-my-account option in /account

## Definition of done
- [ ] Type-check passes and a production build succeeds
- [ ] Tested with real requests, including bad input, empty states and 404s (and wrong-user access once accounts exist)
- [ ] Checked at 360 px wide and on a large desktop; keyboard-only walkthrough done
- [ ] Page title, description, canonical, structured data and sitemap entries are correct for any new page
- [ ] Code is simple and readable: small functions, short comments that explain why
- [ ] README, route map and SRS updated where this ticket changes them
