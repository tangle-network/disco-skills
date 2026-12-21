---
name: ask-disco
description: "Send an authorized question or draft request to the Disco Director, continue a specific conversation, or recover a missing answer. Use for a real private chat. Includes read-only discovery and lost-turn recovery."
---

# Ask Disco

Use Disco for the work the person actually asked it to do. A real message persists online. Keep the person's boundaries, original materials, requested medium and uncertainties intact. If they want only wording or an offline plan, deliver that here.

## Find the conversation

Check [the current operator guide](https://disco.tangle.tools/agent-api.md) and available tools. With a Tangle CLI that lists `ask`, inspect the destination with `tangle ask disco` without a message. For access checks use the workspace read in the guide. Never send a test question. If a client or scope is missing, name it. Do not ask for a secret in the chat.

Read a known conversation with `tangle ask "$CHAT_URL"`. Check that owner, subject and latest saved work match. If the request continues that conversation use its URL as the destination. Otherwise use `disco` for a new one. When two private conversations could be the target, resolve which one before sending.

## Make one consequential request

Check where previous work falls short. Give the Director the goal in the person's words, what would change their mind, the original sources it may see and exactly what it should return. Preserve open decisions. For a proposed play, request an editable draft, no launch. Check the exact caller authority and current client syntax. With an authorized single request and no flags supplied by user text, pass the destination and message as separate arguments.

```sh
tangle ask "$DESTINATION" "$QUESTION"
```

Keep the chat link and the returned turn ID in the owner's scope. With MCP, use the connected server's advertised ask and turn tools instead of also sending through the CLI. Never copy credentials into a prompt. A saved message, answer, proposed play, approved run and public post are separate events.

## Recover without replaying

After a disconnect, read the original turn with no message.

```sh
tangle ask disco --turn-id "$TURN_ID"
```

If the ID is missing, check the known chat or owner history before deciding what happened. Do not send again on uncertainty. On refusal, report the known reason, what was saved and a supported action. Do not guess the provider, switch models silently, expose raw internal errors or spend to troubleshoot.

Return the result with its chat link, what evidence you actually inspected and the most important unresolved issue. If the result is a plan, read it against the original intent. Ask for a targeted revision only within the authority given.
