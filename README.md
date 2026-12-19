# The Evidence Desk
 
An interactive, browser-based detective game and a gift for my cousins. Click the drawer in a crime scene, zoom in to a dark desk, and use a magnifying glass to find five pieces of evidence, each hiding a memory.
 
**Live demo:** https://beginner-paradox.github.io/evidence-desk/

## Why I made it
My cousins love thriller and detective games, so I turned the desk into a case file. The photos in the drawer are their favourite game character profile pictures and each clue is something only they would recognize.

## How to play

1. Hover over the chest of drawers in the crime scene. It glows when it can be examined.
2. Click it. The camera zooms into the drawer and the desk appears.
3. Move the magnifying glass with the arrow keys. Only the area under the lens is lit.
4. When the glass covers more than half of an item, the item lifts and gets a gold outline.
5. Press **Enter** to open the drawer and inspect it.
6. Find all five items to stamp the case **Case closed**.


| Action | Control |
|---|---|
| Enter the desk | Click the drawer hotspot |
| Select an item | Arrow keys |
| Open the selected item | Enter |
| Return to the crime scene | Back to the room button |


## Features
- A crime-scene home page with a custom magnifying-glass cursor and a smooth camera zoom into the drawer
- A spotlight dek : everything is dark except the circle under the glass
- Overlap detection : and item is selected when glass covers more than 50% of it.
- Five items, each with its own evidence:
  - **Letter:** scattered notes
  - **Photo:** four randomly positioned and rotated photos
  - **Map:** illustrated map cards
  - **List:** a diary image
  - **Song:** a tilted tape-recorder image that plays `drum_beat.mp3`
- The song stops when drawer closes or another item is selected.
- A clue counter, and a "Case close" stamp when all five are found.
- Brass drawer pull, evidence tags, and a 'prefers-reduced-motion' fallback.