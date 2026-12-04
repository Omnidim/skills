# OmniDimension is installed in Hermes

Enable it, then sign in with your OmniDimension account. If you don't have one, the sign-in page lets you make one.

```
hermes plugins enable omnidim
hermes mcp add omnidim --url https://mcp.omnidim.io/mcp --auth oauth
```

Then ask Hermes something like:

- "Call +91 98xxxxxxxx and ask if they deliver on Sundays."
- "Build a voice agent that answers my shop's phone and takes orders."
- "Summarize yesterday's calls."

Hermes asks you before anything that places a call, sends a message or spends money. Calls are billed per minute from your OmniDimension balance. See [omnidim.io/pricing](https://omnidim.io/pricing) for your rate.
