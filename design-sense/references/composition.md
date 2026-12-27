# Composition: from tidy to memorable

Read this for every Sell, Show and Buy surface, and section 7 for tools. The rest of the skill keeps a design from being wrong. This file is about making it worth remembering.

What award-level sites share, whatever their style: **one idea, carried through the whole page.** It decides the layout, the type, the pictures and the one thing that moves. Four in ten need no 3D at all. A still screenshot of the first view already works. What they are weakest at is usability and accessibility, so a page that keeps both has an edge, not a handicap.

## 1. One sentence that organises the page

Finish this sentence before choosing fonts or colors: **"The page is a ..."**

- It names a thing with a structure: a drawer of labelled files, a tide table, a cutting pattern, a night shift, a cross-section, a score sheet. "Modern and warm" is a mood and organises nothing.
- It comes from the subject's own work, documents, places or numbers, not from its shop window. A beekeeper is not a honeycomb pattern but the year of a hive.
- It survives the second section. If only the hero knows about it, it is decoration. Write down what it does to the navigation, the prices, the form and the footer.
- It does not cost the visitor anything: offer, price and action are found as fast as on a plain page. Navigation and forms stay ordinary.

Write three such sentences from three different sources (a document of the trade, a place or process, a number or data set). The first is usually the one everybody has.

## 2. First view: choose a form

| Form | Works when | Needs |
|---|---|---|
| **Type as image**: a word or number so large it becomes the picture, cut, stacked, or with one letter replaced by the subject | The name or claim is short and strong | A face with character, tuned by hand at this size |
| **Object at scale**: one thing much larger than expected, running off the edge | There is a real object, photo or a drawing that holds up | A confident crop, one light direction |
| **Working instrument**: the visitor does the real thing at once (pick a date, turn a dial, enter a length) | The offer is a choice or a result | True data, a useful state before the first touch |
| **Map or section**: a place, route, building or body, drawn as the layout | Location, layers or a path explain the offer | Labels that are the navigation |
| **Data portrait**: every seat, day, tree or order as one mark | A number makes the point | Real or clearly marked sample data |
| **Document of the trade**: timetable, label, ticket, ledger, specimen sheet | The field has a strong graphic tradition | Its true grid and terms, no fake stains or tape |
| **Index as hero**: the content list itself, set large, with counts | The collection is the offer | Good names, a preview on focus and hover |
| **Split world**: two grounds meet (day and night, before and after, raw and finished) | The offer is a change | A dividing line that carries meaning |

Text left, picture in a rounded card right, two buttons below is the form that comes out when nobody chooses. It is allowed when it wins the comparison in section 6.

## 3. Rhythm: the page as a sequence

- **Contrast of scale.** The largest element is 8 to 15 times body size on desktop, the smallest is quiet. A page where headings run from 32 to 48 px has no peak.
- **One peak, one rest.** One section takes the full width and height, one is nearly empty. The others stay calm so that these two count.
- **Edges.** At least one element leaves the content column: bleeds off the screen, spans two sections, or sets its text on another line of the grid. If every section starts at the same x and has the same heading, intro and content, redesign two of them.
- **Ground.** Change it where the story changes, not in alternating stripes.
- **Density.** Put one dense, exact passage (a table, a list, a specification) next to a wide open one. Precision is what makes the big gesture believable.
- **Every page, not only the first.** The idea shows on inner pages too: the depth scale runs along the price table, the ground of the section returns behind the form. An inner page of headings and tables in the same type is a template again. The page where people book or pay gets as much care as the first view.
- **Phone.** A composition of its own: the big element gets a new crop, not a smaller size. Keep the idea visible in the first 600 px.

## 4. Pictures without a photographer

Use real photos when the project has them. Never put up stock or invented photos of real people and places. Otherwise draw in SVG, CSS or canvas, and draw like an illustrator:

- **Generate from data or a rule**, instead of placing shapes by hand: growth rings from years, a stitch pattern from a formula, contour lines from noise. Forty precise marks look designed; five hand-placed shapes look like clip art.
- **Big and cropped.** The same drawing looks like an icon inside a bordered card and like art direction when it spans the viewport and is cut by its edge.
- **Few colors, all from the page.** Two or three, flat, plus one shadow tone from one light direction. No outline around everything.
- **One construction rule:** one stroke width, one angle set, one corner logic. Look at the subject's real proportions first; a wrong silhouette is worse than none.
- **Layers:** foreground cut off, middle ground sharp, background quiet. Text belongs into the composition, on a calm area planned for it.
- **Material** only if it belongs to the subject: paper grain, halftone, engraving lines, as an SVG filter or pattern at low strength.
- **True to the thing.** Look at the drawing alone at full size and ask what a person who works there would laugh at: a raft under the water line, a door without a handle, a scale that contradicts the text. Then the labels: each beside its part, on a calm ground, none touching a line, readable on the darkest and lightest spot.
- Give a meaningful drawing `role="img"` and a label; hide decoration from screen readers.

If the drawing does not hold up in the screenshot, drop it and use type or data as the picture. A weak illustration costs more than none.

## 5. Type and color with conviction

- **Load the font for real** (self-hosted WOFF2, or the project's font service) and check in the screenshot that it arrived. A design planned for a special face and shown in a system font has lost its voice. If no font can be loaded, choose a system stack on purpose and let scale, weight and setting do the work.
- **Set the display line by hand:** break it by sense, tighten tracking with size, line height 0.85 to 1.05, align the optical edge, check umlauts and descenders against the next line.
- **Give each voice one job:** one for the statement, one for reading, perhaps one for data. Contrast in kind (condensed against wide, slab against grotesque) beats two similar sans faces.
- **Commit to color.** One color owns a third or more of the first view, or the page is deliberately almost colorless with one hit. Small accents spread evenly over white or cream are the undecided middle.
- **Take colors from things**, with their real neighbors: the primer red of a ship hull next to its grey, not "red".

## 6. Compare rendered sketches, not descriptions

An idea in words always sounds good. Before building, sketch and look:

1. Build **three first views plus the start of the next section** as single HTML files in the temp folder, real text, fonts loaded, 15 minutes at most for all three. They differ in the sentence of section 1, the form of section 2, the ground and the type; three layouts in one palette are one idea.
   A sketch counts when its **main picture is really there**: the drawing generated, the photo placed, the type at final size, both widths filled. A headline over an empty field or a row of plain bars tells you nothing, and next to it the tamest sketch always wins.
2. Put them side by side: `node <skill>/scripts/walk.mjs --compare a.html b.html c.html --out <temp dir>/sketches`, and open `compare.png`.
3. **Judge the idea, not the finish.** Text over a picture, a clipped word, a wrong size are ten-minute repairs and no reason to drop a sketch; a generic idea cannot be repaired. If you lean towards the calm, tidy one, name what it has that a template does not. Judge without the text: which one could only be this subject? Which would you still recall tomorrow? Which gets the visitor to the offer fastest? Which would hold up next to the best site of this field?
4. Take the strongest, name its weakest point, and improve that before anything else. If none is clearly better than a good template, the sentence was weak: write new ones. Do not mix three halves.

**Check that the idea survived.** Put the finished first view next to the chosen sketch (`--compare sketch.html <url>`). Ideas shrink while building: the picture turns into an icon, the bold ground into a pale tint, the special form into white cards. If the sketch is stronger, the build is not done.

After the build is technically clean, do it once more: open the full page, pick the weakest section, redesign it, look again. Stop when the weakest section is one you would show.

**Motion:** one moment that explains the idea (the section fills, the drawing assembles, the state changes), started by load or by the visitor. Everything else only gives feedback. The first view must be complete before any script runs and with reduced motion; many celebrated sites show an empty screen when their effect fails.

## 7. Tools with character

In tools the idea sits in the **view of the data**, not in decoration.

- Ask how the people in this job picture their work: a week as a board, tables on a floor plan, vessels at a quay, garments on a rail. If a view like that answers the daily question faster than a table, make it the main view and keep the table as the second one. If not, build the best table there is.
- Lead with today: what is late, what is next, what is blocked, each with its action beside it.
- **The idea is on the first screen.** A strong view behind the second tab, beside a start page that is half empty, is wasted. Join them: search and due list next to the wall, and typing filters the wall.
- Show choices of up to about seven options as visible choices with their status, not hidden in a select. Name every row action; an unlabelled "..." may hold the rare ones only.
- **Show the thing itself at the size of its meaning.** If color, shape or position is how people recognise an item (the hold color of a climbing route, the berth of a ship), it fills the card or draws the map. A 12 px dot beside grey text turns every trade into the same white kanban board.
- The first screen belongs to the work. A row of number tiles, a banner and a page title push it away; on a phone the first real item starts in the upper half. Put a count into the filter it belongs to.
- Fill only the action that is due now. When every row has a filled button in the brand color, nothing stands out and the late item looks like the rest: outline the row buttons, or make the whole row the target.
- **Use the width.** On a desktop or tablet a record is one line: number, name, person, date, state, action, aligned in columns, 48 to 64 px high. A phone card stretched to 1100 px, with the text on the left, the buttons on a second line and nothing between, shows five records where fifteen fit. One or two actions per row; the rest belongs in the detail view.
- Order by urgency, not by the calendar: overdue stands above due today. Hints about sample data or storage are one quiet line, never a banner above the work.
- Character comes from exact things: numerals with a good shape, one subject color with one meaning, the trade's own words, tight alignment. Color otherwise marks only state.
