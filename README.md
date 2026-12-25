# Sound On for X

![Sound On for X: stop unmuting every video](picture.png)

X starts every video muted. This small browser extension plays them with the sound on as you scroll.

Prefer a simple page? **[gaganraip29.github.io/sound-on-for-x](https://gaganraip29.github.io/sound-on-for-x/)**

## [⬇ Download the ZIP](https://github.com/gaganraip29/sound-on-for-x/raw/main/sound-on-for-x.zip)

## Setup

1. Download the ZIP and unzip it. Keep the folder, because the extension runs from it.
2. Open `chrome://extensions` (in Edge, `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the unzipped folder.
5. Refresh X and click once anywhere on the page.

It works on x.com in a computer browser, not in the X phone app.

## How it behaves

- Only one video plays sound at a time.
- Mute a video with X's own speaker button and the rest stay muted, until you unmute one or refresh.
- The volume you set carries over to the next videos.
- GIFs are left alone.
- To turn it off, use its switch on the extensions page.

## Privacy

It collects nothing and sends nothing anywhere. Your browser will say it can "read and change your data on x.com", because it has to reach the video players there. It runs on no other site, and all the code is in [`extension/unmute.js`](extension/unmute.js).

Not made by or connected with X Corp.
