---
# Concept level only. Numbers are lab results, not production; open questions are in the local review notes.
title: GetPod live browser
summary: A live view of the real browser an AI agent is using. I led the work to make the stream steady and the text sharp.
org: Crown Labs (Foundation Labs)
role: Led stability and picture quality
period: "2026"
order: 2
stack:
  - Go
  - WebRTC
  - Video encoding
  - Load testing
problem: >-
  In GetPod you can watch an AI agent use a real browser and take over at any time. A teammate built the first
  version, and it worked. But the video froze, sometimes went black and reconnected, small text looked soft and
  the pointer trailed the mouse.
outcome:
  - "Freezes over one second: 5 and 12 in two lab runs with changing quality, none in the best fixed-bitrate run."
  - "Longest gap between frames in the same lab: 3.6 and 5.3 seconds before, 0.8 seconds in that run."
  - "Picture similarity to the source (SSIM, 1.0 is identical): 0.85 to 0.99 at the same target bitrate, on a sample page."
  - "Trade-off: a fixed bitrate can't back off on a slow connection. A capped adaptive mode is what I'd build next."
metrics:
  - value: "0"
    label: freezes over 1s in the best lab run, from 5 and 12
  - value: "0.99"
    label: picture similarity (SSIM) in a lab test, from 0.85
---

## My role

I led the stability and picture-quality work. A teammate built the first version of the stream. AI agents helped
me measure, write code and test.

## What didn't work

The first fixes looked right, and the problem stayed.

- **Waiting longer between quality changes.** Fewer changes, but the quality still bounced up and down.
- **A different encoder setting.** Better on paper, but the black screens stayed.
- **Keeping idle connections open.** A real bug, but not this one.

## Finding the cause

We stopped guessing and compared the server logs with a recording of what the viewer saw. The server looked healthy
while the picture was frozen. Local tests passed too, because a local connection accepts much larger packets than
many real networks do.

There was more than one cause:

- **The bitrate kept changing.** Every change restarted the encoder, and the viewer saw a freeze.
- **Packets were too large for some networks.** The full frames were the biggest, so they were the ones lost.
- **Every frame was rescaled by one pixel.** That blurred the text before the video was even compressed.

## The fix

- **Held the bitrate steady** by default, so the encoder keeps running.
- **Sent smaller packets**, and resent the ones that were lost.
- **Stopped rescaling** and sent full frames less often, which leaves more of the bitrate for detail.
- **Took the pointer out of the video.** The viewer's own browser draws it, with no delay.
