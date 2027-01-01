# Midnight in New York

A free game for the Mac: walk and fly through New York City by day, at sunset, at Christmas and on New Year's Eve.

**[See the game and download it](https://quangng2000.github.io/midnight-in-new-york/)** or go straight to the [latest version](../../releases/latest).

[![The Brooklyn Bridge and Lower Manhattan at night](docs/img/hero.jpg)](https://quangng2000.github.io/midnight-in-new-york/)

| | |
|---|---|
| ![The Statue of Liberty by day](docs/img/liberty.jpg) | ![Sunset on 42nd Street](docs/img/street42.jpg) |
| ![Christmas at Rockefeller Center](docs/img/rockefeller.jpg) | ![Midtown at night](docs/img/midtown.jpg) |

Every picture was taken in the game.

## What you need

- A Mac with an **M2 chip or newer**. M1 and Intel Macs cannot run it.
- **macOS 15** or later
- **24 GB of memory** or more is advised. The game used 14 to 21 GB in tests. With less it warns you at the start; you can still play, but it may run slowly or stop.
- About **25 GB of free disk space** to download and unpack it. The download and the installed game are about 10.3 GB each.

It has only been tested on one Mac so far, an M4 Pro with 48 GB. Reports from other Macs are welcome under [Issues](../../issues).

## How to install

The game is too big for a single file on GitHub, so it comes in parts.

1. Open the [latest release](../../releases/latest) and download all **6** files from `Midnight-in-New-York.tar.part01` to `part06`, and `SHA256SUMS.txt`, into your Downloads folder. Wait until every download has finished. You do not need the "Source code" files that GitHub adds: the game is not in them.
2. Open the Terminal app, paste this line and press Return. It checks the parts, joins them and unpacks the game, which takes a few minutes.

   ```bash
   cd ~/Downloads && shasum -a 256 -c SHA256SUMS.txt && cat Midnight-in-New-York.tar.part* | tar -xf -
   ```

   Every part should say `OK`. If one says `FAILED`, nothing is unpacked: download that part again.

3. Move **Midnight in New York** from Downloads to your Applications folder. You can then delete the parts.

### If macOS will not open it

This app is not notarized by Apple, so macOS may block it the first time. If you trust this download:

1. Open the game once. In the warning click **Done**, not "Move to Trash".
2. Open **System Settings → Privacy & Security**, scroll down to Security and click **Open Anyway**.
3. Confirm with your password.

The app runs in Apple's sandbox and has no permission to use the network.

## Controls

You start high above the city. Press **3** to stand on Times Square.

| Key | What it does |
|---|---|
| Mouse | Look around |
| W A S D | Walk, or fly when you are high up |
| Left Shift / left Ctrl | Run / walk slowly |
| Right mouse button | Closer |
| Q / E or wheel | Farther away, up over the city / nearer |
| M or Tab | Map: click any spot, Enter goes there |
| 0 to 9 | Go to a famous place (with left Shift: fly there) |
| Left / right arrow | Previous / next place |
| T / R | Later / earlier in the day |
| C | Christmas on and off. Does nothing during New Year's Eve: press N first |
| N | New Year's Eve on Times Square, shortly before midnight. N again ends it |
| J | Be somebody else (on foot) |
| P | Best or smooth picture |
| B | Free camera |
| X | Sound off and on |
| H | Hide the text and the small map |
| K | Record a film, K again ends it |
| Esc | Free the mouse and show all keys |
| Cmd Q | Quit |

Macs with 32 GB of memory or more start with the best picture, other Macs with the smooth one. If the game runs slowly, press **P** until it says that the smooth picture is on.

## Known issues

- The first start can take a minute or two, and the game can look frozen for half a minute of it. Please wait.
- The best picture runs at up to 30 pictures a second. On the test Mac it drops to about 25 on New Year's Eve.
- Going to another place shows a loading picture for a few seconds.
- People in a crowd can overlap each other or things.
- The back of the first visitor's hoodie looks ragged close up. Press **J** to be somebody else.
- The camera can jump in tight spots, such as between parked cars.
- Dark grain can flicker around moving shoes in the shade.
- A few subway stairs are partly blocked by a railway pillar.

## Credits and legal

The list of sources and recordings with their licences is in the game (press Esc, then I) and in [CREDITS.txt](CREDITS.txt). The licences of the software libraries are inside the app, in `Contents/UE/NOTICES.txt`.

- Map data © OpenStreetMap contributors, [ODbL 1.0](https://www.openstreetmap.org/copyright). The map data made from it for this game is available on request under the same licence: please open an [issue](../../issues).
- This game uses Unreal® Engine. Unreal® is a trademark or registered trademark of Epic Games, Inc. in the United States of America and elsewhere.
- Some pictures, films, 3D shapes, movements, music and sounds were made with the help of AI tools.
- This is an unofficial fan project. Names of shops, brands and buildings belong to their owners. None of them sponsors, endorses or is connected with this game.

The game is free to download and play. The source code is not public.
