# VERTORIQ//MOTION
Independent media orchestration layer for HyperFrames. No proprietary assets or credentials belong in this public repository.

## Setup
Install Node.js 22+, FFmpeg, then run `npx skills add heygen-com/hyperframes` and `npx hyperframes init mint-demo`. Follow upstream documentation for composition authoring and `npx hyperframes preview` / `npx hyperframes render` inside the generated project. Pin audited dependency versions before production.

## Workflow
Approved product data → validated brief → composition authoring → preview → render → human QA → manual publication. No automatic posting or paid APIs by default.

Run `node vertoriq-motion/validate.mjs vertoriq-motion/examples/mint-demo.json` from repository root. This validates metadata only; it does not render video.

Brand profiles: MINT (product ads), TREKT (event highlights), MotorCity (game trailers), VERTORIQ (software demos). Use approved assets only. Never invent prices, product specifications, or logos.
