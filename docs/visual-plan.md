# Ming1566 · At the emperor’s desk

Art direction and preproduction brief · revision 01 · baseline 937f21e · planning only

## 1. Repository understanding summary

[Source snapshot](https://github.com/sw3550/Ming1566/tree/937f21e) · Read-only source review. No running build or rendered layout tests. Sizes below distinguish CSS measurements from proposed art targets.

This is a six-seat Chinese-language deduction game. One human sits with five computer players in normal play. In src/engine/game.js, newGame independently deals six of 17 identities and three seats each to 严党 and 清流. Each side draws one secret objective. Eight offices start unowned. 嘉靖 is the authority behind two hidden motives, each assigned one of two readings. The emperor is outside the deal.

Each round reveals one of 15 issues and rotates the opening seat. A normal turn buys one decision. 收钱 conceals salary versus gift. 上疏 stakes reputation on 甲 or 乙. 查账 yields private evidence and allows a public claim that can be false. 弹劾 risks a false charge or costs the target reputation and office. 捐输 converts wealth into standing or buys an available office. 密奏 guesses both motive names once per game. Active abilities use a skill choice, while triggered abilities resolve conditionally. See src/ui/human.js and src/engine/actions.js.

Settlement weighs memorials against both motives. Players infer preferences from outcomes. Preserve the timing of sealed choices and the alternate 跟风递减 scoring described in renderStatic. Current src/data/config.js starts each seat at 2 wealth and 3 reputation. Objective bonuses (+6) and balancing (+2 at a gap of 6) affect hidden totals. At 28 or round 10 the game compares totals, including ties. Keep numbers live as the prototype is tunable.

|Surface and source|What exists|Art opportunity|
|---|---|---|
|index.html, src/main.js|Direct start, status, speed, tips reset, new game|Keep a quiet title. No splash, chapter or map layer.|
|src/ui/render.js, seatHTML and renderTable|Six name seals, skills, fame and delta, pills, last three actions, phone seat expansion|Faces aid tracking across turns. Preserve names, especially when compact.|
|centerHTML|Round and emperor, hidden or revealed thoughts, event and two positions, office pool|One shared dilemma scene. Identical backs preserve uncertainty.|
|renderMe and human.js|Task progress, team information, turn, hints, actions and last eight notes|Labels and sparing icons help frequent decisions. Keep private facts here.|
|index.html, renderStatic, renderLog|朝报, copy record, thought glossary, memorial history and quick rules|Quiet rows, outcome marks, small motive objects. Preserve selectable text.|
|src/ui/dom.js, main.js|Tips, choices, notifications, end result, replay or inspect log, copy fallback|Reuse borders and disclosed faction marks. Keep forms plain.|

The current Vite page uses JS-built HTML, CSS grid, typographic seals, colored chips, gold rectangles and flash states. The assets directory contains a naming README only. No playable image set was found. Geographic cues belong to events and offices. The game has no travel view or generic role selection.

## 2. Recommended visual direction summary

**Make the emperor the stillest face at the table.** Six people look across a desk, a single painted incident explains what is at stake, and two closed cards withhold the answer. Aim for watchful, formal, intimate, restrained and slightly uneasy. The brightest plane should be the decision paper. Keep the largest dark shapes in hats and collars. Reserve small saturated accents for information the player can act upon.

## 3. Visual style guide

|Layer|Direction|
|---|---|
|Paper and ink|Warm paper #F7F1E5, ink #251F1B, secondary #62574C. Dark mode lacquer #211D1A, paper-white type #F4EBDD, muted #C9BBAA. Use opaque reading planes.|
|Signals|Seal red #A33429 and deep jade #215F59 for disclosed faction marks, light variants #FFAEA0 and #85D4C6 on dark. Pair square and round contours with names. Antique brass #BC934A for edges and backs. Active seat gets a pennant and existing outline. Keep outcome words and signs.|
|Paint|Fine ink construction under thin, opaque mineral-color layers. Model cheek planes and eyelids sharply. Lose edges in sleeves, distant roofs and mist. Matte silk catches narrow highlights. Avoid theatrical rim light, glossy 3D and distressed filters.|
|Setting|Suggest depth through a dark foreground sill, clear middle ground and pale far plane. Use timber posts, tiled eaves, lattice screens, plain wood desks, ceramic dishes, inkstones, folded paper and red seal impressions. Select two cues per scene. No scenic wallpaper behind rules.|
|Marks and furniture|Use bold carved gaps and a flat ink silhouette. A doubled fine rule and one stepped corner connect cards to the modal. Weave only in exposed board gutters. Make loose cards feel physical through consistent margins and one shallow shadow.|
|Chinese type|Retain Noto Serif SC 700/900 for names and issue headings, Noto Sans SC 400/600 for rules and controls. Keep 16px body at roughly 1.55 line height. Use 14px secondary labels where space permits, horizontal text, tabular digits where available and system CJK fallbacks. No image lettering.|

### Historical anchors and license

The [Palace Museum study of Ming official dress](https://www.dpm.org.cn/Uploads/File/2019/11/25/u5ddbb3f9e989e.pdf#page=32) describes the rounded, raised rear and side wings of the black gauze cap and the importance of dress distinctions. The [Met’s sixteenth-century peacock textile](https://www.metmuseum.org/art/collection/search/44079) illustrates how specific an embroidered rank signal can be. Its present round shape reflects later cutting. Use these as research references only.

**Ground in period forms.** Start formal civil figures with a round collar, layered inner neckline and correctly proportioned black gauze headwear. Use tied hair beneath appropriate caps, pinned hair for 芸娘, restrained woven patterns and plausible folded documents. Separate the sovereign through imperial cap silhouette, central posture and muted ochre. Check his cap, palace attendants and any visible insignia against dated examples before final approval. Avoid Qing queues, conical court hats, modern envelopes, European wax seals, fantasy armor and wuxia poses.

**Artistic interpretation.** Character descriptions are casting proposals based on names and skill flavor. The data establishes abilities, not exact age, costume, biography or likeness. Vary beard texture, brow, shoulder line, cap silhouette, fabric weight and gaze. Suggest seniority through economical gestures and better cloth. Keep precise rank badges below crop unless verified. A merchant’s silk, a worker’s hemp and a court attendant’s spare grooming are interpretive cues. No actor likenesses. The two geometric faction emblems are game symbols. Neither robe color nor face should predict loyalty, possession of office, bribery or a hidden motive.

## 4. Full asset inventory

[Open the production register](visual-inventory.csv). Each of its 70 rows includes the ID, priority, Chinese key, category, source, purpose, visual brief, target dimensions and ratio, alpha, reuse, filename, future placement and a self-contained first prompt. Dimensions describe approved masters. Unique means one subject design, reusable means a component shared across contexts. All 70 are proposed.

|IDs|Count|Decision|
|---|---:|---|
|P01–P17, P18|18|One bust per playable identity plus the emperor|
|E01–E15|15|One scene per issue, shared by both positions|
|X01–X08, B01|9|One object per motive and one common back|
|O01–O08|8|Movable office tokens|
|A01–A10|10|Six main actions, skill and three subordinate choices|
|R01–R02, F01–F02, S01–S04|8|Resources, disclosed sides, turn and three outcomes|
|D01, U01|2|Board weave and a mirrored corner|

P0 (17) establishes the recurring visual vocabulary and tests likely failures. P1 (41) completes the cast and most information-bearing art. P2 (12) completes the library with lower incremental value. All issues may appear randomly. E07, E10 and E14 are later because they reuse weather, petition and frontier studies. Release randomized families together or use their uniform text fallback until complete.

## 5. Character bust portrait system

Paint one 4:5 master per person from upper chest to cap, with 6–9% air above the crown. Place eyes at 39% of height and keep both eyes inside the middle 45% of width. Soft upper-left window light, warm grey neutral paper, fixed exposure and eye-level perspective. Favor frontal or 10–25° turns. Secondary hat tips may leave the square crop, but preserve the central cap, eyes and beard root. Save a focal point per master.

Use shoulder-up square crops at seats, chest-up detail on expansion. A waist-up study is unnecessary in this interface. Test a squint, a held breath or a lifted brow. Reject shouting, halo lighting or a villainous grin. Compare facial silhouettes with caps masked before relying on costume. Differentiate older 徐阶 and 严嵩 by cheekbone, beard mass and head angle. Differentiate 吕芳 and 杨金水 by age, cap and tension around the mouth.

First calibrate 海瑞, 严嵩 and 芸娘. Add 嘉靖 and 张居正 to lock authority and age range. Follow with 高拱, 徐阶, 严世蕃, 胡宗宪, 赵贞吉 and then 吕芳, 杨金水, 沈一石, 郑泌昌, 何茂才, 朱七, 齐大柱, 李玉湖. Compare each batch against the first three. All playable names have equal draw eligibility. No generic portraits needed. Minor witnesses in scenes stay anonymous and small.

## 6. Card and event illustration strategy

Spend a painting where a player must recognize a new public situation across turns. For E01 show both crops sharing one bund. For E02 show damaged fields close up. For E13 pull back to show a river swallowing the horizon. Contrast a coastal alarm with customs cargo, and an arriving courier with a waiting payroll clerk. Show the question before policy is chosen. No auspicious glow, implied culprit, victorious side or red versus green split.

The eight X objects each cover both readings. The glossary can show both descriptions, a peek gets only the authorized name and matching object, and the final reveal adds the true reading in type. Use the same B01 for every unknown slot. Never encode identity in wear, filenames exposed as hints, alternate text or tint.

|Secret task from src/data/tasks.js|Shared art in private task block|
|---|---|
|把持内阁, 执掌钱粮, 耳目天下|O01, O02, O08 respectively|
|广开财路, 充盈国库, 两袖清风|R02, A05, A08 respectively|

Keep progress and conditions in text. Public task completion gets only what the log discloses. Offices, actions and results earn icons. Triggered skills stay written on their character card. Rules, tips, copy fields and history rows need only rules or a corner. Scenes share the portraits’ pigments but trade facial detail for geography and silhouettes.

## 7. Moderate UI enhancement proposal

**Low risk.** Keep the existing grid, disclosure panels, modal, toasts and focus order. Preserve 44px minimum buttons. Add 16–20px glyphs with a 6px label gap, a restrained paper surface and identical 22×30 backs. Keep numbers and button labels visible when icons fail. Preserve reduced motion. Use empty alt for repeated decorative marks and the existing live name for identity.

**Moderate.** Desktop uses the current four-column table and the 340px side column from 1000px. Put the square portrait in the current 60px seal footprint with the name set immediately below in a seal-like rule. At 700–999px keep the single main column. In the center, put a 32px emperor beside the round, then event heading, a centered 2:1 plate up to 192×96px, equal-width 甲 and 乙 text blocks, then wrapping office chips. Drop the plate first if the choices fall below a comfortable reading area. No text across paint.

Below 700px retain center, five opponents, expandable detail and own seat in that order. The compact rules currently hide several labels. Keep a live two- or three-character name visible even when the 40px seal becomes a face. If the column cannot hold it, use the existing name seal alone. Keep the 76px self slot, allow an 80×100 bust in expanded detail and omit office glyphs before shortening office names. Show the special turn pennant independently of selection. Never place an extra click target inside the seat.

**Optional polish.** Mirror U01 only on spacious modal corners. Reuse final disclosed marks beside scores. Keep the public record, hints, notes and copied text free of ornamental glyphs. Avoid extra animations.

## 8. Prebuilt asset production workflow

1. Approve the proposed roster and sample scope first. Future production begins with the eleven examples below, one candidate per ID. Use the register prompts verbatim for the baseline. Compare variations only for failed tests. Approve a contact sheet and a static table mockup at phone and desktop sizes before commissioning the balance.
2. Future working archive outside the shipped build uses art-source/{category}/{ID}/v001/ for approved references, master, mask and prompt record. Record model/version, seed if supported, crop, rights, reviewer and revision. Increase v002 onward without overwriting approved sources. Store only approved derivatives under assets/visual/{portraits,events,thoughts,offices,actions,resources,factions,status,table}/. D, U and B share table. Use the CSV lowercase ASCII names, optional -40, -80 or -160 width suffixes for crops, and a stable Chinese-key-to-file manifest independent of deck order.
3. Prompt template for painting uses period and medium + ratio + family camera and light + individual visual brief + neutral exclusions. For symbols use period + cut shape + alpha and margins + object + smallest test size + exclusions. Keep family wording fixed. For every generation exclude legible type, numbers, UI, signatures, fantasy effects and modern objects. Render all Chinese separately later. Use only rights-cleared study material.
4. Work in batches of three to five faces, related environments, then object families. Keep one approved face and one landscape visible during review. Reuse lighting and pigment references, never the same face. Draw simple marks as clean paths from approved silhouettes where cheaper. Test at actual size before paying for upscaling. One master supplies every crop. Never generate a new image for a reading, score, loyalty change or outcome.
5. Deliver sRGB opaque WebP and transparent PNG as listed. Keep lossless sources offline. Target under 25 KB per seat crop, 90 KB per event display image and 5 KB per small glyph. Test exports for dark fringes and paper banding. Keep all image production offline and ahead of release.
6. Review at 360, 699, 700, 999, 1000 and 1440px, both themes, grayscale and 200% zoom. Require readable names, no clipped actions, no horizontal page scroll, discernible focus and normal text contrast of at least 4.5:1. Compare six random busts at 40px. Ask reviewers to match each to the larger portrait and distinguish open versus closed packets. Reject a confusing pair before scaling up.
7. Compare the same seat with opposing secret assignments, salary versus gift and concealed versus peeked motives. Public images must remain identical until disclosure. Check office transfer, lost office, empty pool, long instructions, private task progress, final tie and failed image loads. These are future acceptance tests. No integration or generation is authorized by this brief.

## 9. Initial prototype pack

Eleven proposed samples, all included in the register. The variation notes describe review options, not extra deliverables. The first review should answer whether the cast is distinct, the politics feel plausible and the table stays easy to scan.

### P01 · 海瑞 · 1024×1280

A lean, severe official anchors the style. Test jaw and beard at 40px. Compare a slight right turn with frontal.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 4:5. Eye-level chest bust, eyes at 39%, warm grey paper ground, soft upper-left window, restrained expression, distinct jaw and collar, small-scale value grouping. Lean middle-aged face, pointed sparse beard, level stare, faded slate round collar, black winged gauze cap, square shoulders. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### P05 · 严嵩 · 1024×1280

A second official tests age distinction under similar headwear. Compare soft and firmer cheek shadows, keeping the gaze neutral.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 4:5. Eye-level chest bust, eyes at 39%, warm grey paper ground, soft upper-left window, restrained expression, distinct jaw and collar, small-scale value grouping. Very old narrow face, soft white whiskers, deep creases, sidelong concentration, rich brown silk, black winged cap. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### P15 · 芸娘 · 1024×1280

The listening pose tests a different silhouette without losing political agency. Try a lower bun if the square crop clips the pin.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 4:5. Eye-level chest bust, eyes at 39%, warm grey paper ground, soft upper-left window, restrained expression, distinct jaw and collar, small-scale value grouping. Adult woman with oval cheeks, listening turn, composed direct eyes, pinned dark bun, single plain hairpin, smoke-blue crossed collar. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### E01 · 改稻为桑 · 1536×768

The land choice tests whether one image gives both proposals equal weight. Compare raised and low horizons through crops.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 2:1. Horizontal narrative plate, one central silhouette, quiet edges, diffuse daylight, equally neutral to both policy options, no outcome or identifiable player. One farmer paused on a bund between mirrored rice paddies and rows of young mulberry, pale morning. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### E13 · 黄河决口 · 1536×768

Flood scale tests whether a wide incident survives a shallow slot. Move the willow cluster inward if lost.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 2:1. Horizontal narrative plate, one central silhouette, quiet edges, diffuse daylight, equally neutral to both policy options, no outcome or identifiable player. Wide ochre river overtopping a high bank, tiny onlookers on dry rise, submerged willows in middle distance. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### X01 · 国库空 · 512×512

An empty treasury tests whether one object fits both revenue and thrift. Remove the last ingot if it reads as wealth.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 1:1. One compact symbolic still life on ivory, side light, strong contour, no directional cues or judgment. Open wooden coffer with pale bottom visible and one dull silver ingot near its rim. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### A02 · 上疏 · 256×256

The frequent memorial action establishes the open document shape. Reduce fold count only if the cuts merge.

> Ming China, Jiajing era circa 1566. Historical board-game graphic, cut-paper precision, transparent ground. 1:1. Single dark ink silhouette, crisp broad cuts, 10% margin, no enclosing circle, clear at 20px. Upright open accordion memorial with three broad blank folds. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### A06 · 密奏 · 256×256

A secret guess must be distinct from ordinary submission. Widen the binding and compare beside A02.

> Ming China, Jiajing era circa 1566. Historical board-game graphic, cut-paper precision, transparent ground. 1:1. Single dark ink silhouette, crisp broad cuts, 10% margin, no enclosing circle, clear at 20px. Closed folded packet held by a broad central binding. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### R01 · 声望 · 256×256

The most public number needs a compact cue distinct from office tablets. Test larger rays against a solid tablet.

> Ming China, Jiajing era circa 1566. Historical board-game graphic, cut-paper precision, transparent ground. 1:1. Bold flat ink silhouette with one internal cut, centered 80% square, test at 16px. Upright ceremonial court tablet with a small flanking pair of rays. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### B01 · 心思牌 · 440×600

Two identical backs test secrecy and imperial presence. Compare single and double diamonds, then choose one globally.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 11:15. Orthographic flat full bleed back, symmetric broad design, no perspective. Antique ochre field, charcoal double diamond enclosing one plain central disc, broad cream inset border. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

### D01 · 朝堂 · 2048×2048

The board tests whether the material unifies a crowded layout. Compare 4% and 8% opacity in both themes.

> Ming China, Jiajing era circa 1566. Restrained historical board-game illustration, mineral pigments and fine ink, matte surface, muted earth and indigo. 1:1. Seamless overhead material study, even diffuse light, no cast shadows or focal objects. Very low contrast warm tobacco brown woven desk covering with fine muted flax threads. No letters, numerals, writing, labels, watermark, modern objects, Qing dress, fantasy, anime or dramatic effects.

## 10. Open questions for the user

- Should the faces be original dramatic interpretations throughout, or should documented historical portraits guide figures with reliable surviving references? Default to original faces with period dress.
- Do you prefer a visible event plate on narrow phones or a text-first center when space is tight? Default to preserving both choices and collapsing the painting first.
- Is there a preferred generation provider or licensing requirement for later production? Default to provider-neutral prompts and recorded rights for every source.
- Would you approve this eleven-item sample for a separate future art review, or swap one official for the emperor to judge imperial styling earlier?

No next stage starts automatically.
