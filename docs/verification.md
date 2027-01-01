# What we checked

21 December 2026 · Private distribution · [Work still open](https://github.com/tangle-network/disco-agent/issues/1194)

## What changed under review

| Revision | What failed | Change worth keeping | A way it could still fail |
| --- | --- | --- | --- |
| [Initial methods](https://github.com/tangle-network/disco-skills/tree/1c223d074ff66a4c8a4e0401aa7cc0d0b60fd73c/skills) | The commission turned a request for a breakthrough into a cautious plan. A tidy small project could satisfy the instructions and miss the user's goal. | [Reframe and sharpen in the skill itself](https://github.com/tangle-network/disco-skills/compare/1c223d074ff66a4c8a4e0401aa7cc0d0b60fd73c...82ed6bf90358720a8997ad7bb53262028eab2f44). Research the strongest known work first. Design backward from the actual result. Pursue competing mechanisms in parallel. | Naming specialists and producing an elegant report still says little about the result. |
| [Second commission](https://github.com/tangle-network/disco-skills/tree/82ed6bf90358720a8997ad7bb53262028eab2f44/skills) | A creative brief could clear every familiar benchmark while losing the creator’s intent. Consider an ensemble whose tactile system reproduces a cue perfectly but leaves a performer unable to initiate a change. | [Discover a better standard](https://github.com/tangle-network/disco-skills/compare/82ed6bf90358720a8997ad7bb53262028eab2f44...739f046af7287e335dc98078bc61eb54757050fb). Compare different works under common conditions. Ask what the performer can now do, then test that on unfamiliar material. | An expert can predict a reaction and be wrong. The performer’s experience is unobserved until a real trial. |
| Evidence and updates | Repeated reports can inflate a count. A difference between snapshots can expose a withdrawn item or mistake a coverage change for a change in the world. | [Compare origins](../skills/evidence-matrix/SKILL.md) and [recheck eligibility](../skills/refresh-a-result/SKILL.md) before comparing results. | A second reader using the same source can repeat the same error. |
| Recommendations | A hot topic generated plausible questions even when someone had already answered them or the person had no reason to care. | [Compare each idea to doing nothing](../skills/choose-a-question/SKILL.md). Direct the person to an existing result, propose the precise unresolved opportunity or abstain. | An interesting-looking premise can still collapse when its source is opened. |

The first two revisions received independent critiques. The examples and critiques informed later instructions. They are exposed regression cases. We have no blinded win rate, cost advantage, proof, taste test or broad claim of creative superiority. Use the [evaluation protocol](../evals/README.md) to collect evidence that could change the next revision.

## Reproduce the release checks

Run from a clean checkout. The inventory reads GitHub tree metadata. The client check creates temporary client homes and compares installed files against the Git archive. It makes no model calls. Review the local files before installing.

```sh
node scripts/check.mjs
node scripts/inventory.mjs
sh scripts/check-clients.sh
```

For a previously downloaded tree inventory use `node scripts/inventory.mjs --from "$DIRECTORY"`. Name each response by replacing the slash in its repository name with an underscore and adding `.json`. For example, use `cursor_plugins.json`. See [what we borrowed](influences.md) for the scope and exact revisions.

| Surface | Observed | Boundary |
| --- | --- | --- |
| Skill format | All ten directories passed the local Agent Skills quick validator. The root manifest passed the [Agent Plugins schema](https://agent-plugins.org/schemas/1.0.0/plugin.schema.json). | These checks cover structure. They cannot establish quality or grant any tool. |
| Codex and Claude Code | Local marketplace discovery and install put all ten methods and the public reader in each isolated client cache. See the [Codex](https://developers.openai.com/codex/plugins/build/) and [Claude Code](https://code.claude.com/docs/en/plugins-reference) instructions. | No model credentials, subscriber traffic or edits to a member’s client settings. A private install does not confer public redistribution rights. No public directory submission was made. |
| Cursor | The [manifest](../.cursor-plugin/plugin.json) points to the same skill directory. | Client installation and routing remain unverified. |
| Disco | The reader refused a withdrawn record. On 1 January 2027, signed-out checks verified seven media files and a companion post’s file. Another post carried two archives with the same name. Verification by name alone stopped. With the two checksums, just one archive’s `index.html` matched the published page. | A byte match establishes neither permission to reuse the work nor a successful rebuild. Missing pages leave the comparison unknown. An empty search cannot establish absence of prior work. |

The plugin icon is the [Disco application mark](https://github.com/tangle-network/disco-agent/blob/34d6a6b6507e56389f77d36eff27439216de096f/web/public/favicon-v1.svg). The [app directory](https://github.com/tangle-network/disco-agent/issues/1195) has its own reviewed source pin. Installing this pack cannot change an existing agent or a saved approval.
