

# WTFScript — Profanity-Based DSL Support for VS Code

A lightweight VS Code extension that brings syntax highlighting, bracket pairing, auto-indentation, and other features to the most brutally honest programming language ever conceived — WTFScript.

---

## 🤬 What is WTFScript?

WTFScript is a DSL (domain-specific language) made entirely of profanity-laced commands. Why write `print("hello")` when you can just `say_that_shit "hello"`?

This extension provides:

- Syntax highlighting for WTFScript (`.wtf` files)
- Auto-closing brackets and quotes
- Indentation and language configuration
- Future support for IntelliSense and autocomplete

---

## 🔤 Language Syntax

| WTFScript Command        | Purpose                          |
|--------------------------|----------------------------------|
| `yo_this_exists x`       | Declare variable `x`             |
| `give_this_shit x 5`     | Assign value `5` to `x`          |
| `say_that_shit x`        | Print value of `x` or a string   |
| `listen_up_bitch x`      | Input from user into `x`         |
| `sum_this_crap a b`      | Print sum of `a` and `b`         |
| `minus_the_damn_thing a b` | Print difference of `a` and `b` |
| `if_the_hell x equals y` | If condition                     |
| `otherwise_fuck_it`      | Else condition                   |
| `keep_doing_this_shit x` | While loop                       |
| `done_with_this_shit`    | End block                        |
| `heres_the_damn_plan`    | Define a function (coming soon)  |
| `take_this_and_go`       | Return from function (planned)   |

---

## 🧪 Sample Code

```wtf
yo_this_exists a
yo_this_exists b
give_this_shit a 10
give_this_shit b 5

say_that_shit "Adding:"
sum_this_crap a b

say_that_shit "Subtracting:"
minus_the_damn_thing a b

if_the_hell a equals 10
say_that_shit "a is 10"
done_with_this_shit
```

---

## 🛠 Installation

1. Download the `.vsix` file from the [Releases](https://github.com/yourname/wtfscript-vscode/releases) or build it yourself:
   ```bash
   vsce package
   code --install-extension wtfscript-0.0.1.vsix
   ```

2. Open or create a `.wtf` file and get coding like a true savage.

---

## 📌 Planned Features

- IntelliSense & autocomplete
- Function definitions and calls
- Runtime integration for in-editor execution
- Debugger support (maybe… unless we rage-quit)

---

## 💥 Because why not?

Let's be real: programming is chaos. WTFScript just says it like it is.

---

## 📃 License

MIT

---

> Made with rage and sarcasm by [GamerFile].
