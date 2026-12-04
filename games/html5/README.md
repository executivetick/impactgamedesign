# Other web games go here

Godot, GDevelop, Twine, any HTML5 game, and **Game Lab games converted to run without Code.org**. Use one folder per game with `index.html` inside. It works exactly like `games/unity/`, including the optional `cover.png` and `info.json`.

## Converting a Game Lab game

Use **`games/converted/`** instead. Those games share one copy of the GameLabJS engine, so each folder only needs `game.js` and `assets/` (see the README there).

`_GameLabTemplate` here is for the rare case where you want a converted game that carries its own copy of the engine, for example a game that needs a modified engine. It's ignored by the Arcade until you copy and rename it.
