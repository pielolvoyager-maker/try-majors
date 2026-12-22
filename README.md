# Tryversity

**Try university before you choose it.**

Tryversity is a prototype where high-school students try university majors through short, real tasks before they choose one, then see where each major is taught in the UAE. Every major opens in a 3D room where the student does the work with tools they tap. An agent named Dalil then turns the majors they tried into 3 real programs, and every number it shows was read from an official page.

Built by Bilal Houjairy (18) for the Dubai Create AI Agents Championship, category Best Youth AI Agent.

## Try it

- **No login (this page):** https://pielolvoyager-maker.github.io/try-majors/
  - **Majors:** 116 majors in 12 faculties. Each one opens in the 3D room of its field (a hospital ward, a workshop, a courtroom) where you try the work one step at a time. All of them also walk through every year of the degree, subject by subject, with a small real problem to try in each subject. Nursing, Computer Science and Marketing also open a mission: one first-job case played in six decisions, where the case changes with what you decide.
  - **UAE map:** a 3D map of the seven emirates with 57 universities and 864 programs. Every university lists its colleges and their programs: 197 colleges, and 12 universities shown by program group because our data does not split them into colleges. 43 of the universities open as a 3D campus.
  - **Universities:** the same 57 universities as a list you can filter by emirate.
  - **Dalil:** press **Run Dalil on a made-up student** to watch the agent pick 3 real programs and hand back the source of every number.
- **Live AI on Claude:** https://claude.ai/artifact/CnYAcXCrTPGevKesu4yJw7
  The version where the AI runs live on the visitor's own Claude account. It needs a Claude login and opens for visitors once the final build is shared.

The page has a section called **For judges: test it in 3 minutes**. In short: take the quick path into the Clinic and examine the ankle with your hands, open the notebook and the agent log, type something worrying in your answer to see the Guard stop the session, then see the profile.

## The agent team

| Agent | Job |
|---|---|
| Dalil | Turns the majors you tried into 3 real programs: it counts, reads official facts, drops weak picks with a reason and hands back every source |
| Checker | Code, not AI: it checks what the student types and every line before anyone sees it, and stops any number that was not read from an official page |
| Mentor | Plays the professor, the boss or the client inside a room, and reacts to what you do in the tools |

The Checker is also the Guard: it stops the session when a message is worrying or carries personal details. The Mentor is also the Coach: after a task it gives one tip and a retry. Both names show in the agent log.

Every number comes from code and checked facts, so anyone can audit them. On this page everything runs offline: the Mentor gives scripted replies, Dalil runs on fixed rules, and the page says so. Live AI runs only in the Claude version, where every AI call is logged with its time, tokens and estimated cost.

## Built for minors

Fictional students only. The page keeps nothing: close the tab and it is gone. Please do not type real personal details. A parent says yes before a real student starts, the student sees every note, and the family decides.

## Real universities

Independent student project. Not affiliated with or endorsed by any university. No logos or copied page text. Buildings are simplified models. Facts come from official pages, checked in December 2026, and each one keeps a link to its source.

## Files

- `index.html` with the style sheets (`*.css`) and scripts (`*.js`) beside it: the app, with no build step and no server.
- `majors/`, `learn/`, `guide/`, `years/`: the content of the 116 majors: rooms, lessons, explanations and the year-by-year walks.
- `uae/`: the universities, colleges and programs with their sourced facts, plus the map, district and campus data.
- `campus.js`, `rooms3d.js`, `uae3d.js`, `uae-campus.js`: the 3D scenes, drawn with three.js (kept in `vendor/`).
- `fonts/`: the two fonts, served from this page.
- `v3/`: an earlier version, kept as it was.

## Credits

- Map data: © OpenStreetMap contributors, under the Open Database License (https://www.openstreetmap.org/copyright)
- Ground pictures: © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium (https://esa-worldcover.org/en/data-access)
- Ground pictures: Zanaga, D., Van De Kerchove, R., Daems, D., De Keersmaecker, W., Brockmann, C., Kirches, G., Wevers, J., Cartus, O., Santoro, M., Fritz, S., Lesiv, M., Herold, M., Tsendbazar, N.E., Xu, P., Ramoino, F., Arino, O., 2022. ESA WorldCover 10 m 2021 v200. https://doi.org/10.5281/zenodo.7254221
- Night lights: We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS). (https://nasa-gibs.github.io/gibs-api-docs/)
- Terrain: United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. (https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- Terrain: Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration (https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- Fonts: Inter and Outfit, under the SIL Open Font License 1.1 (`fonts/OFL-inter.txt`, `fonts/OFL-outfit.txt`)
- 3D engine: three.js, under the MIT License (`vendor/three-LICENSE.txt`)

The map shows the same credits under **Imagery credits**.

© 2026 Bilal Houjairy. All rights reserved.
