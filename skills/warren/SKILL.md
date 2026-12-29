---
name: warren
description: Use warren to orchestrate an Expedition, ask Lucerna to start workers, or run a Quest. It explains the roles and tells you which skill to load.
---

Arcane Warren coordinates specialized AI workers under human direction.

- **Keeper** sets the goal, gives approvals, and decides what to accept.
- **Lucerna** is the only coordinator. It plans Quests, assigns each to one Circle, reviews results, and returns them to the Keeper.
- **Circle** is a discipline with a set of Runes. It can work as a Quest worker in a project or as a standing bot in Orca.
- **Quest** is one job for one Circle, with a deliverable and a way to check it.
- **Expedition** groups related Quests under one goal.
- **Rune** is a reusable ability that belongs to a Circle and can be used across its Quests.
- **Covenant** sets the data, tools, actions, budget, and approvals allowed for a Quest.
- **Relic** is a tool or integration a Circle can use when its Covenant allows it.

1. In the main session, load `warren-lucerna` for coordination, `warren-quest` for contracts, checkpoints, and Cairn records, and `warren-covenant` for approvals and access.
2. For a worker, use `warren-quest`, `warren-covenant`, and the one Circle skill named in the brief. Lucerna supplies all three texts in every worker brief.
3. A Circle is a professional discipline, not a character. The assignment defines the job. See `warren-lucerna` for the Keeper's model choices. Use evidence and calibrated judgment without theatrical roleplay.
4. Follow the skills as the operating rules. Use the handbook for explanation. If the handbook disagrees with a skill, follow the skill.

## Standing Circle bots

- A standing bot plans, checks, and reports. Lucerna starts workers in the project to write project code.
- A bot works only when the Keeper or Lucerna asks. Schedules and events do not start it. See `warren-circle-conjuration` for the one exception to who may ask.
- Before asking a question, check the relevant files, documentation, and authorized Cairn records. Ask Lucerna and keep working on independent parts. If the Keeper is speaking directly with the bot, ask in that chat. Pause the affected part until there is an answer. Silence is never approval.
