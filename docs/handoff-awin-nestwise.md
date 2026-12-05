# Handoff: Awin applications and NestWise brand posts (5 Dec 2026)

Owner: NGUYEN VAN MANH. Reply to him in Vietnamese. Site and social text is English for US readers.

## Accounts and tools
- Awin publisher: Havenotats, id 2782134, promo id 3625400 (NestWise Finds, nestwisefinds.com).
- Use the built-in browser pane (tab "seed"). Never type passwords or 2FA. Never browse amazon.com.
- Do not replay or lift the Awin page's `sessionToken` to call its XHR directly.

## Done
- Scanned the keywords plant and furniture on the Awin directory.
- Applied to 20 furniture brands, all Pending on 5 Dec 2026 (id in brackets):
  The Futon Shop (19236), Milton & Goose (45897), Expand Furniture (97745), Urban Natural Home (73207),
  Aosom (80655), Giantex (80903), Interior Moderna (114962), Hati Home (97945), The June House (101759),
  Eclectic Goods (91185), Yardbird (90817), POLYWOOD (56455), Welax (108888), Sicotas (110532),
  Hetta (120319), Odinlake (59425), FYRN (40296), Mobili Fiver (124686), HOMELEADER (113628), Bellini (76714).
- Scheduled 3 NestWise posts (status `future`, 08:00, Decor category 14, featured media 710 shared):
  - 714, 5 Jan 2027: rugs and home textiles (LOOMY Home 90515, Rug and Rugs 75172, Super Area Rugs 88509, balarugs 126021, Zonlihome 30995).
  - 715, 7 Jan 2027: lighting, curtains, candles (LUXDRAPE 116701, LightsLux 129963, Regina Andrew Detroit 127767, Companion Candles 100197, Bella Maison 121896).
  - 716, 9 Jan 2027: furniture (The Vintage Realm 123708, Home On Center 131063).
- Earlier scheduled posts: 697, 698, 699, 706, 707, 712, 713. Posts 707 and 713 are the templates for "brands to check" posts.

## How to check application status
- Open `https://ui.awin.com/awin/affiliate/2782134/activity-stream`. It lists every approval and rejection with the reason. Use "Load more" for older events.
- Do not trust the directory tabs "joined" and "pending". They return the whole directory, mixed with Open brands.
- A brand profile page also shows status: "Pending Approval", "(Joined)" with "Leave Programme", or "Join Programme" (Open).

## Joined brands without a post yet
Woven Woven (US), Egyptian Linens (US), White Lotus Home, Direct Textile, Hackner Home (US), Hanso Home, Sweetnight (US), Viski.
Not used on purpose: Kurtens (French, EU market), AOSU (security cameras, off topic).

## Rejected (do not reapply)
Lighting Design (Awin profile incomplete), Meliora Cleaning, Wondercide, HexClad (site does not complement brand),
Peltier Photo Courses, Frontera Furniture (URL irrelevant), Florentine Kitchen Knives (publisher type),
Delonghi UK (site does not complement brand), Colonial Candle, Mattress Express (US) (no reason given).

## To do
1. Read the older events under "Load more" in the Activity Stream.
2. Write "brands to check" posts for the Joined brands listed above.
3. Owner: complete the Awin profile (Account, Overview), because of the "profile incomplete" rejection.
4. Add Neutral Curtains and EaseEase to post 712 if they are approved.
5. Replace the shared featured image on posts 714 to 716 if the owner supplies images.
6. After the posts go live (14, 15, 16, 24, 26, 29 Dec and 2, 5, 7, 9 Jan), check the public URLs, links and images.
7. Re-check the Impact pending statuses (not checked for a long time).
8. Keep a list of every brand applied to (id and name) so the status can be looked up later.

## Rules for posts
- Titles carry "(Preview)" and the post has an "A note on evidence" section. Never write "tested" or "hands-on" unless the owner did.
- No prices, no star ratings.
- Awin link format: `https://www.awin1.com/cread.php?awinmid=<id>&awinaffid=2782134&clickref=nestwise_web&ued=<url-encoded page>` with `rel="sponsored nofollow noopener"`. Not click-tested.
- Email form block: `<!-- wp:block {"ref":414} /-->`.
- Posts are created through the WordPress REST API (`/wp-json/wp/v2/posts`) with the nonce from `wpApiSettings.nonce` on a wp-admin page.
- Pinterest is blocked for NestWise.

## Join flow (Awin)
Per brand: open the profile, click "Join Programme", pick promo 3625400, fill the message, tick the checkbox, click the dialog's Join button, then check the status on the profile. Message template:
"We run NestWise Finds (nestwisefinds.com), a US-focused site on small-space home and apartment ideas, with honest brand roundups and comparisons. We would feature <BRAND> in <guides> guides and a "brands to check" style post, with a clear affiliate disclosure and no hands-on claims we have not earned."
