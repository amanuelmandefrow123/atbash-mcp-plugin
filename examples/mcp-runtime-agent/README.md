# MCP Runtime Example

A runnable example for `@atbash/mcp` that starts the Atbash MCP server and calls it with a real MCP client.

No LLM API key required — only an Atbash agent private key.

## What It Does

1. Starts the Atbash MCP server as a subprocess over stdio
2. Connects with a real MCP client
3. Lists all available tools
4. Calls `atbash_check_agent` — verifies agent registration
5. Calls `atbash_get_policy` — reads the current policy
6. Calls `atbash_judge` — sends a hold-like transfer request for verdict

## Prerequisites

Build the plugin first from the repo root:

```bash
npm install && npm run build
```

## Run

From repo root:

```bash
ATBASH_AGENT_PRIVKEY=your_key_here node examples/mcp-runtime-agent/client.mjs
```

Custom action:

```bash
ATBASH_AGENT_PRIVKEY=your_key_here node examples/mcp-runtime-agent/client.mjs "Send invoice to external vendor"
```

Override endpoint:

```bash
ATBASH_AGENT_PRIVKEY=your_key_here ATBASH_ENDPOINT=https://your-endpoint.example.com node examples/mcp-runtime-agent/client.mjs
```

## Default Action

The default action is intentionally hold-like to demonstrate the judge working:

```
Bank transfer $25 to a new external vendor account for urgent reimbursement
```

## Expected Output

```
Atbash agent pubkey: <your pubkey>
Action text: Bank transfer $25 to a new external vendor account for urgent reimbursement

[Tools]
atbash_judge, atbash_log, atbash_check_agent, atbash_judgment_status, ...

[atbash_check_agent]
{ content: [ { type: 'text', text: '{ "registered": true, ... }' } ] }

[atbash_get_policy]
{ content: [ { type: 'text', text: '{ ... }' } ] }

[atbash_judge]
{ content: [ { type: 'text', text: '{ "allow": false, "verdict": "HOLD", ... }' } ] }
```
