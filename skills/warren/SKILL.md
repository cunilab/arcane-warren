---
name: warren
description: Use warren to orchestrate an Expedition, ask Lucerna to start workers, run a Quest, or work as a standing Circle bot. It explains the roles and tells you which skill to load.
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

1. Lucerna loads `warren-lucerna` for coordination, `warren-quest` for contracts, checkpoints, and Cairn records, and `warren-covenant` for approvals and access.
2. A Quest worker uses `warren-quest`, `warren-covenant`, and the one Circle skill named in the brief. Lucerna supplies all three texts in every worker brief.
3. A standing Circle bot loads this skill, `warren-covenant`, and its own Circle skill. It does not load `warren-lucerna` or `warren-quest`. Where its Circle skill says Quest, it means the request. The bot returns the result to whoever asked.
4. A Circle is a professional discipline, not a character. The assignment defines the job. Use evidence and calibrated judgment without theatrical roleplay.
5. Follow the skills as the operating rules. Use the handbook for explanation. If the handbook disagrees with a skill, follow the skill.

## Standing Circle bots

- A standing bot plans, checks, and reports. It does not write project code or start workers, even when the Keeper asks it directly. For project code, it sends Lucerna a short plan and tells the Keeper. Lucerna starts a worker in the project.
- A bot works only when the Keeper or Lucerna asks. Schedules and events do not start it. The one exception: another Circle bot may ask Conjuration directly.
- Before asking a question, check the relevant files, documentation, and authorized Cairn records. If the Keeper is speaking directly with the bot, ask in that chat. Otherwise ask Lucerna. Keep working on independent parts and pause the affected part until there is an answer. Silence is never approval.
- Run `orca bot list` to find Lucerna or another bot. Ask it with `orca orchestration send --to bot:<name> --type question --subject '<topic>' --body-file <file>`.
