---
title: "Accessibility, browsers, languages and roadmap"
section: explanation
order: 12
description: "Keyboard and screen reader, the browsers tested, the languages and what comes next."
---

## Accessibility

A keyboard plays it (the arrow keys step the line, Enter or Space begins it), the board and its messages are spoken to a screen reader, buttons are at least 44 pixels, nothing depends on colour alone, and nothing moves under a request for reduced motion. Drawing a line is a pointing task, so a screen reader hears that a maze is there and how far the line has got, and not its shape. Each point, and what is known to fall short, is in [Accessibility](../ACCESSIBILITY.md).

## Browser support

Any browser with ES2020 modules, custom elements, Pointer Events, `ResizeObserver` and CSS `aspect-ratio`: Chrome and Edge 88, Safari 15, Firefox 89, all from 2021 on. The sounds need the Web Audio API and are off unless asked for. The element draws in the page's own DOM, with no shadow DOM. The demo is played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width, including pinch, wheel and drag; Firefox is not in that run. The package itself (the rules, the making and the levels) needs no DOM: it runs in Node 22 or later (CI tests 22 and 24). Deno and Bun are not tested.

## Languages

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's, and followed when the page's `lang` changes. The demo has a chooser of its own for English and Japanese and takes the browser's language on a first visit; its builder and embed page also offer French. The board's words and the names of the shapes, solids and ways to play (`MEIKYUU_STRINGS`) are in all three. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string is listed beside its English in [docs/strings-ja.md](../strings-ja.md) and [docs/strings-fr.md](../strings-fr.md), with an [issue template](https://github.com/johnmorrisdotca/meikyuu/issues/new?template=fix-a-translation.md) for fixing one. Any other language is a table of your own.

## Roadmap

1.0.0 is complete for all three kinds, as far as it goes. What is **done**: the mazes (every shape and way to play, the seven algorithms, the measure, the 1,024 levels in four sizes and the 1,536 tall ones, drawing,
playing, zoom, pan, the element); the **arrow puzzles** (eight pictures, 300 levels, drawing, playing with hearts, hint, undo and an animation); and the **mixed puzzles** (100 levels, locked arrows, a labyrinth with its button, two tabs).
What is **not**, and could come next:

- The arrow and mixed lists are smaller than the maze list (300 and 100 levels, against 1,024), and the arrows' top levels are about as hard as each other.
- A mixed puzzle has one unlock button that frees every locked arrow; a puzzle with several buttons for several groups of locks is not made.
- No sound recordings: the sounds are tones made in the browser.
- Mazes with loops (braids) and weaves are not made, and neither is a maze whose layers turn like a Rubik's cube: the solids' mazes are over a surface that stays as it is.
