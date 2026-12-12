# Tryversity

**Try university before you choose it.**

Tryversity is a prototype where high-school students try university majors through short, real tasks before they choose one. A team of AI agents plays the professor, the boss or the client, studies what lights the student up, and writes a profile for the student and their parents.

Built by Bilal Houssein (18) for the Dubai Create AI Agents Championship, category Best Youth AI Agent.

## Try it

- **No login (this page):** https://pielolvoyager-maker.github.io/try-majors/
  Walk the 3D campus of 12 faculties and 116 majors. Every major opens as a 3D room (a hospital ward, a workshop, a courtroom) where you try the work with tools you tap, one step at a time. Press **Run the agent team** to watch five agents guide a made-up student through a nursing case, or open any major and try it yourself in practice mode with scripted replies.
- **Live AI team on Claude:** https://claude.ai/artifact/CnYAcXCrTPGevKesu4yJw7
  The same page with the agents running live. It needs a Claude login.

In about 2 minutes: press **Run the agent team**, follow each agent in the bar at the bottom (the live version shows the time and cost of every step), press **Test the Guard**, then read the profile. When you try a major yourself, the **Behind the scenes** switch shows the same agent bar, the Observer's notebook and the agent log.

## The agent team

| Agent | Job |
|---|---|
| Mentor | Plays the professor, the boss or the client |
| Observer | Studies how the student works and writes notes the student can read |
| Coach | Gives one tip and a short retry |
| Guide | Writes the profile and plans the next month |
| Guard | Checks every message for privacy and safety |

Signals are measured by code, explained by AI and shown to the student. Every AI call is logged with its time, tokens and estimated cost.

## Built for minors

Fictional students only. The page keeps nothing: close the tab and it is gone. Please do not type real personal details. A parent says yes before a real student starts, the student sees every note, and the family decides.

## Files

- `index.html`, `style.css`, `team.css`, `room.css`, `hero.js`, `app.js`, `content.js`: the app, with no build step and no server.
- `campus.js` and `rooms3d.js`: the 3D campus and the 3D rooms, drawn with three.js (kept in `vendor/`).
- `majors/`: the catalog of 116 majors in 12 faculties.

© 2026 Bilal Houssein. All rights reserved.
