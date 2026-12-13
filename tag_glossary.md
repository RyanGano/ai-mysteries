# Tag glossary — how to tag a book

Reference for the tagging step of `create_new_book.md`. Read this **before choosing a new book's
tags** or adding a tag to an existing one. Nothing here is loaded into context by default — it is
kept out of `CLAUDE.md` deliberately, so read the file when you tag.

Tags appear on catalog cards and drive filtering. **Don't limit tagging to plot mechanics**
(crime type, audience) — tag setting, era, and subject too, whenever one is load-bearing to the
story (a boat, a specific decade, a sport, a profession). A thin tag list under-serves filtering
as much as a bloated one; the goal is that a book's tags actually describe what it's about.

**The live catalog is the source of truth for which tags exist — not this file.** Tags are book
data (`BookMeta.tags`), stored in Cosmos like everything else in the "no book-specific data in
code" principle; there is no separate tags table or endpoint. The table below is a **semantic
glossary** — what each tag means and when to use it — kept for judgment calls, not an exhaustive
or authoritative list. Never gate a "does this tag already exist" check on whether it appears
here; a tag can be live on prod without ever being added to this file. (Several already are.)

## The procedure

1. **List what the story is genuinely about** — mystery type, audience, setting/world, era, and
   any load-bearing subject (a profession, an object, a mode of transport, a sport). Don't stop
   at the crime-type tags; a book set on a 1953 sleeper train or in a 1926 dig is missing real
   information if it's only tagged `Death`.
2. **Check the existing tag list for a close match first — against the live catalog, not this
   file.** Fetch `GET /api/books` from the prod API and union every returned book's `tags` array;
   that live set is the real list of tags in use. Reuse whenever the meaning is close enough that
   two tags would just fragment the same filter (a tag for `Sea` and a tag for `Ocean` are the
   same tag — pick one and always use it). Prefer the existing wording even if your first instinct
   used different words. Use the glossary below for what each tag *means*, since the live catalog
   only gives you the bare tag strings.
3. **Only add a genuinely new tag** when nothing existing (live) covers the concept. A new tag is
   fine even if only one or two books will carry it at first (see `Wedding`, `Haunted`, `Medical`,
   `Western` below) — narrow-but-real is better than forcing a book under a tag that doesn't fit.
4. **Add the new tag(s) to the book.** If it's a genuinely new tag, also add it to the glossary
   table below with a "when to use" line — a documentation courtesy for future judgment calls,
   not a gate; the book is fully shipped (and the tag fully live) via Cosmos alone, with or
   without this table being updated. Since this is a doc-only edit to a markdown file (not app
   code), committing it does not violate the zero-code/zero-redeploy rule for adding a book.

## Glossary

Meanings only — not guaranteed exhaustive; see step 2 for the authoritative live list.

| Tag | When to use it |
|---|---|
| `AI` | AI system is a character or central to the plot |
| `Animals` | an animal is the subject of the mystery (missing, hurt, or the thing everyone is hunting) |
| `Archaeology` | an excavation/dig setting is central |
| `Art` | a painting, artwork, or its authenticity/attribution is central to the mystery |
| `Aviation` | an airplane/flight setting is central |
| `Blackmail` | someone is pressured with a secret — a note, a threat, a "you know what I know" — and the mystery turns on who holds the secret and what it made the victim do |
| `Camp` | a summer camp, scout camp, or overnight-camp session is the setting — a temporary community of kids and counselors with its own jobs, rules and rituals |
| `Church` | a church, abbey, monastery, or religious practice — a pilgrimage, a parish, a bell tower — is the setting or load-bearing to the mystery |
| `Circus` | a circus, carnival, or traveling show is the setting — the mystery turns on the outfit's own trades, rigging, stock, or the way a show lives and moves together (not a stage production; that's `Theater`) |
| `Cozy` | low-stakes, warm-toned, no violence |
| `Craft` | a hand trade is central — carving, quilting, casting, joinery; the mystery turns on how the thing was made, repaired, or faked |
| `Death` | a death occurs but murder is ambiguous or contested |
| `Energy` | a power project or energy supply — a wind farm, a dam, a mine, a grid — is load-bearing to the stakes; the mystery turns on who gains or loses when it is built, sited, or stopped (the machinery itself as a system is `Technology`) |
| `Family` | a family relationship — parent and child, siblings, a marriage — is load-bearing to the mystery's stakes or a suspect's motive |
| `Farming` | a working farm, vineyard, orchard, or other land worked for a living is the setting — the mystery turns on a crop, a harvest, livestock-keeping, or who holds the land (a hobby plot or show garden is `Gardening`) |
| `Film` | movies as a business or a craft are central — a cinema, a drive-in, a projection booth, a print or a reel; the mystery turns on how a picture gets shown, shipped, or stopped (not a stage production; that's `Theater`) |
| `Finance` | money itself is the subject: an investment, a fund, a bank book, shares or a wager on lives. The mystery turns on who gets paid, how much and when (a stolen object is `Theft`) |
| `Food` | cooking, a food stall, a kitchen, or a dish is load-bearing — the mystery turns on what gets made, sold, priced, or given away (a garden that grows it is `Gardening`; a farm is `Farming`) |
| `Friendship` | a group of friends, and what they owe each other, is load-bearing — the mystery turns on who knows whom well enough to notice, cover, or impersonate (a blood or married relationship is `Family`) |
| `Future` | set on Earth in a recognizable future (decades ahead, not off-world) where what has changed — the climate, the machines, how a place runs — is load-bearing to the mystery (a station or ship in space is `Space`) |
| `Games` | a game, puzzle, or played competition is central — an escape room, a puzzle chain, a games night (chess and spelling bees count here; an athletic contest is `Sport`) |
| `Gardening` | growing things for love or show is central — an allotment, a garden, a greenhouse, a horticultural show (land worked for a living is `Farming`) |
| `Haunted` | a haunting/ghost premise is central (real or staged) |
| `Historical` | set in a distinct past era (not present-day) |
| `Hostage` | someone is held against their will — a siege, a hold-up, a kidnapping — and the mystery runs through that standoff |
| `Journalism` | a newspaper, newsroom, or broadcast news operation is central to the mystery |
| `Kid Friendly` | suitable for young readers (simple vocabulary, no violence) |
| `Labor` | a union, strike, or labor dispute is load-bearing to the story's stakes or a suspect's motive |
| `Legal` | a court, trial, jury, or legal proceeding is the setting or the frame — the mystery turns on a process with rules about what may be said, written down, or taken out of a room |
| `Library` | a library, archive, or a collection of books/records is the setting or the subject of the mystery |
| `Medical` | hospital/clinical setting, a sanatorium or curative baths, or medical negligence is central |
| `Military` | an armed-services setting or chain of command is load-bearing — a wartime post, a ship's company, a unit under orders; the mystery turns on rank, doctrine, or what gets reported up |
| `Murder` | at least one suspect is a deliberate killer |
| `Museum` | a museum, planetarium, or public collection is the setting — the mystery turns on an accessioned object, its case, its label, or the paperwork behind it |
| `Music` | music-making, a recording, or a music business (shop, studio, band) is central to the mystery |
| `Nautical` | a boat, ship, submarine, canal, or open-water setting is central |
| `No Crime` | no crime has been committed — the mystery is a misunderstanding or loss |
| `Pageant` | a pageant, coronation, or judged civic competition of people is central — the mystery turns on scoring, judging, a title, or who was crowned (not an athletic contest; that's `Sport`, and not a stage production; that's `Theater`) |
| `Politics` | government, elections, or a political movement is load-bearing to the mystery's stakes or a suspect's motive |
| `Prohibition` | the 1920s–33 US alcohol ban is load-bearing — a speakeasy, a still, a rum run, a federal agent; the mystery turns on a place or a trade that is illegal simply for existing |
| `Railway` | a train or rail setting is central |
| `Romance` | a romance thread is central to the story |
| `School` | a school setting (classroom, gym, playground, the crossing outside) is central |
| `Science` | a science experiment, project, or fair is central — the mystery turns on how a real reaction or test works (a lab's machinery or an industrial system is `Technology`) |
| `Space` | a space station/off-world setting is central |
| `Sport` | a sporting competition or event is central |
| `Technology` | tech system or industrial setting is load-bearing to the plot |
| `Theater` | a stage/theatrical production setting is central |
| `Theft` | a genuine theft of a valuable object is the crime (a real culprit, not a misunderstanding) |
| `Wedding` | wedding or ceremony setting |
| `Western` | frontier/Western US historical setting |
| `Wilderness` | a remote, hard-to-reach natural setting — a mountain lookout, a desert crossing, a polar station, deep backwoods — where the isolation itself shapes what anyone could do |

Retired by consolidation (don't re-add): `Wine` (use `Farming`), `Spa` (use `Medical`), `Travel`
(too broad to filter on — tag the mode or the purpose instead: `Railway`, `Nautical`, `Aviation`,
`Church`).

Deliberately **not** a tag: `Mystery`. Every book on the site is a whodunit with an investigator,
so the tag carries no filtering signal — don't re-add it.
