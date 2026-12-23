---
# Concept level only. Numbers are lab results, not production; open questions are in the local review notes.
title: GetPod live browser
summary: A live view, with sound, of the real browser an AI agent is using. I led the work to make the stream steady and the text sharp, and to add the sound.
org: Crown Labs (Foundation Labs)
role: Led stability, picture quality and live sound
period: "2026"
order: 2
stack:
  - Go
  - WebRTC
  - Video encoding
  - Live audio
  - Load testing
problem: >-
  In GetPod you can watch an AI agent use a real browser and take over at any time. A teammate built the first
  version, and it worked. But the video froze, sometimes went black and reconnected, small text looked soft and
  the pointer trailed the mouse. There was no sound at all.
outcome:
  - "Freezes over one second: 5 and 12 in two lab runs with changing quality, 2 and 0 in two runs with a fixed bitrate."
  - "Longest gap between frames in the same lab: 3.6 and 5.3 seconds before, 1.2 and 0.8 seconds with a fixed bitrate."
  - "Picture similarity to the source (SSIM, 1.0 is identical): 0.85 to 0.99 at the same target bitrate, on a sample page."
  - "Sound the viewer's browser had to fill in: about 18% before the timing fix, 0% after. One test tone, on a local connection."
  - "Trade-off: a fixed bitrate can't back off on a slow connection. A capped adaptive mode is what I'd build next."
metrics:
  - value: "0"
    label: freezes over 1s in the best lab run, from 5 and 12
  - value: "0.99"
    label: picture similarity (SSIM) in a lab test, from 0.85
---

## My role

I led the stability and picture-quality work, and the work to add live sound. A teammate built the first version of
the stream. AI agents helped me measure, write code and test.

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

## Adding live sound

The first version was silent. We added sound as its own stream next to the video, so a video restart doesn't
restart the sound. The viewer can mute it.

At first it sounded noisy and slowed down, even though no packets were lost. Two causes mattered most:

- **The timing labels were uneven.** Every packet arrived, but the labels jumped around, so the viewer's browser kept
  stretching the sound and filling gaps. We now count time from the audio samples themselves.
- **The audio buffer was too small** for a busy machine. A larger one removed most of the gaps and adds a little delay.

We also tried sending the packets at an even pace. It didn't help, so we took it out.
