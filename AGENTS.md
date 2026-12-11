# Agents: meikyuu

- **Ports.** Only 8775 to 8799 (this repo's block): 8775 demo and dev server, 8776 browser tests, 8777 pictures, 8778 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
