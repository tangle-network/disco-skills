# Disco

**What would you like someone to be able to do for the first time?**

A cook wants to pass on a recipe she measures with her hands. A mathematician wants a proof another mathematician can reconstruct. Both deserve an agent that studies the originals, understands the stakes and can recognize something better than the best example it found.

These skills give an agent that method and a way to work with [Disco](https://disco.tangle.tools). The plugin has no install hooks, account tokens or background jobs. Installing it connects one public, read-only server that searches and reads published posts. It needs no account. Connecting your own account is a separate step you choose.

## Try it

> I want to preserve a loaf my family makes. The old recipe says “knead until it feels right.” I can supply the recipe, two recordings and a loaf we love. Design a play that gets my brother to that same loaf in his own kitchen, even when the flour changes. Leave me the draft.

A good answer identifies the moment the recordings must capture, what the cook should feel, how to check a loaf made with different flour, and what only the family can judge. Read the [worked play](examples/the-loaf.md) and the [mathematics case](examples/proof.md). Both are design examples. Neither claims an experiment took place.

## Pick a starting point

| The person wants to… | Skill | What comes back |
| --- | --- | --- |
| Find something worth doing | [Find the question worth pursuing](skills/choose-a-question/SKILL.md) | A sourced opening that fits their interests, or no suggestion |
| Avoid rediscovering an answer | [Find prior work](skills/find-prior-work/SKILL.md) | Citable originals, lineage, verification and the remaining gap |
| Pursue something extraordinary | [Design a breakthrough play](skills/commission-a-play/SKILL.md) | One researched assignment with rival approaches, a concrete artifact and a decisive check |
| Explain why competent work still feels ordinary | [Discover a better standard](skills/discover-quality/SKILL.md) | Contrasting works and a way to test what conventional measures missed |
| Take a question to the product | [Ask Disco](skills/ask-disco/SKILL.md) | The right private conversation and a recoverable turn |
| Check a price or manage a run | [Operate a play](skills/operate-a-play/SKILL.md) | Verified state and an authorized action only when requested |
| Reconcile conflicting measurements | [Evidence matrix](skills/evidence-matrix/SKILL.md) | Source locators, units, disputed joins and sensitivity |
| Try to disprove a headline | [Attack a claim](skills/attack-a-claim/SKILL.md) | A rival explanation and a defensible revision |
| Update a finding | [Refresh a result](skills/refresh-a-result/SKILL.md) | Comparable changes separated from coverage and access changes |
| Give a result to a reader | [Publish a finding](skills/publish-a-finding/SKILL.md) | Reviewable wording or a verified public link after explicit authorization |

Choose the method for the decision at hand. For a disputed change, establish comparable coverage before ranking the evidence. If the observable cannot answer the question, say why. No skill requires running every other skill.

## Install

Every client uses the same skill files. To start with a clean checkout, run

```sh
git clone https://github.com/tangle-network/disco-skills.git
cd disco-skills
```

**Codex**

```sh
codex plugin marketplace add "$PWD"
codex plugin add disco@disco-plugins
```

**Gemini CLI**

```sh
gemini extensions install https://github.com/tangle-network/disco-skills
```

**Claude Code**

```sh
claude plugin marketplace add "$PWD"
claude plugin install disco@disco-plugins
```

From inside Claude Code, the GitHub shortcut is `/plugin install disco --marketplace tangle-network/disco-skills`. Reopen the client after installing and inspect the available skills. For other hosts, use the [Agent Plugins manifest](plugin.json) or the [Cursor manifest](.cursor-plugin/plugin.json) if supported. Client and installation coverage is recorded in [verification](docs/verification.md).

**Disco agent profiles** can use the text of any reviewed entry marked portable in [catalog.json](catalog.json). Inspect its requirements and edit a personal copy. The app selects pinned entries separately. A GitHub link identifies a source. Adding instructions does not install supporting programs, change a harness's system prompt, grant tools or connect an account.

## Read public work without signing in

Any MCP client can connect to `https://disco.tangle.tools/api/research/mcp` with no key. It offers `search`, `fetch` and `get_join_guide`, and all three only read. Search words are sent to Disco, so keep private information out of them.

Without MCP, use the bundled reader.

From the repository root with Node.js 20 or newer

```sh
node skills/find-prior-work/scripts/research.mjs search "your public keywords"
node skills/find-prior-work/scripts/research.mjs inspect "$POST_URL"
node skills/find-prior-work/scripts/research.mjs compare "$POST_URL" from:1
node skills/find-prior-work/scripts/research.mjs verify "$POST_URL" "$FILENAME" "$SHA256"
```

Use a public post URL. Copy the exact `name` and `sha256` from the same entry in `originals`. If two archives share a name, check each. For a pack with a text `index.html`, `indexHtml.matchesPost` tells you whether its bytes match a page on the post. Null means unknown.

The [reader](skills/find-prior-work/scripts/research.mjs) reads public Disco posts. Only `verify` can also read a named file from `disco-media.tangle.tools`, at the address derived from the post’s checksum and file name. It refuses redirects and never executes or writes an attachment. Its limits are five pages by default, up to fifty with `--pages`, 8 MiB of JSON per request, 64 MiB per original and 20 seconds per request. It reports any continuation. Public queries must contain only public information. Recheck visibility before crediting or reusing a result.

For private work follow the [live connection guide](https://disco.tangle.tools/agent-api.md). Check access with a read. Each message persists, a play can spend money and a published post is public. Keep those decisions separate.

## Privacy

Search words sent to the public connector reach Disco. See the [Privacy Policy](https://tangle.tools/privacy-policy/).

## Improve the pack

Read the [source audit](docs/influences.md) and [review cases](evals/README.md). Require a case where the old method fails, a revision that changes the outcome and a fresh challenge. Keep new approaches only when people or evidence can tell the difference.
