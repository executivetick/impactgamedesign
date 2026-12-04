# Converted Game Lab games go here

Game Lab games that run on the site's own **shared GameLabJS engine** (`engines/gamelab/gamelab.js`), with no Code.org needed. There's one copy of the engine for every game, so you **don't** put `gamelab.js` or an `index.html` in these folders.

```
games/converted/
  SpaceOdyssey/
    game.js          <- required: the student's Game Lab code (text mode)
    assets/          <- the game's images, named like its animations (ship.png for setAnimation("ship"))
    cover.png        <- optional: the Arcade card picture (630 x 500 looks best)
    info.json        <- optional: title, creator, genre, course, controls…
```

**To convert a game:**
1. In Code.org, open the project in **text mode**, select all the code, and paste it into a file named `game.js`.
2. Save the game's images into an `assets` folder, named like the animations in the code.
3. Put both in a folder named for the game, using letters, numbers, `-` or `_` only, with no spaces (e.g. `SpaceOdyssey`).
4. Go to `github.com/executivetick/impactgamedesign/upload/main/games/converted`, drag the folder in, and commit.

The game appears in the Student Arcade about a minute later, labeled **HTML5**, since it runs as plain JavaScript (embedded Code.org games are labeled **Game Lab**). It starts right away on its own title screen; players click it once, then use the keyboard.

**If a game shows a "GameLabJS Error" screen,** it uses a Game Lab command the engine doesn't support yet. Keep that game as a Code.org link in `games/gamelab/` instead, or ask for the engine to be extended. When the engine in `engines/gamelab/gamelab.js` is updated, every converted game gets the fix at once.
