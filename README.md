# 💻 TermOS — A Real Terminal Inside Your Browser

<div align="center">
<img src="assets/demo.svg" alt="TermOS — animated demo" width="100%"/>
</div>

> A full virtual terminal in a single web page — 44 commands, a persistent filesystem, pipes, redirects, tab completion, five themes, and two games hiding in the shell. No install, no backend.

**▶ Live demo:** https://iliyasarete.github.io/TermOS/

## 🖥️ What's inside

**44 commands** across the virtual filesystem: `ls`, `cd`, `pwd`, `mkdir`, `touch`, `cat`, `echo`, `rm`, `cp`, `mv`, `tree`, `find`, `grep`, `wc`, `head`, `tail`, `stat`, `chmod` and more — everything you'd expect from a tiny Unix.

- **Virtual filesystem** that persists in `localStorage` — your files survive a refresh
- **Pipes, redirects and command chaining:** `cat notes.txt | grep fib | wc -l > count.txt`
- **Tab completion** for commands and file paths
- **Command history** with ↑/↓ arrows
- **Built-in calculator** with a proper recursive-descent parser — parentheses, precedence, decimals, no `eval()`
- **5 themes:** Aurora, Amber, Matrix, Dracula and Paper — switch live with `theme`
- **`neofetch`** with ASCII art, `matrix` rain overlay, `snake` and `guess` games playable right in the shell
- **`open`** launches every one of my other live projects straight from the terminal
- **`download`** saves any virtual file to your real machine
- Authentic **boot sequence**, status bar with live clock, and CRT-style scanlines

## 🔬 Verified (tested in Node before shipping)

- **195 automated checks** against the pure shell core
- Filesystem operations (create, copy, move, remove, nested paths) verified
- Tokenizer → pipe → redirect pipeline verified end-to-end
- Calculator parser tested for precedence, parens, unary minus and errors
- Every one of the 44 commands returns sane output on sane and insane input

## 🚀 Run

Open `index.html` — pure JavaScript, zero dependencies, works offline. Try `help` first, then `neofetch` and `snake`.

## ❤️ Author

Made by [@iliyasarete](https://github.com/iliyasarete) · MIT License · ⭐ Star it if you've ever typed `sudo` into a browser tab.
