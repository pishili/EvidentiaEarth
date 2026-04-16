# Software Skills & Learnings

---

## Kill a process occupying a port

```bash
lsof -ti :8001 | xargs kill -9
```

| Part | Meaning |
|---|---|
| `lsof` | "list open files" — on Unix, everything is a file, including network ports |
| `-t` | Terse mode — print only the process ID (PID), nothing else |
| `-i :8001` | Filter to processes using port 8001 |
| `\|` | Pipe — feeds output of the left command as input to the right |
| `xargs` | Takes stdin and passes it as arguments to the next command |
| `kill -9` | Forcefully terminate a process (`-9` = SIGKILL, cannot be ignored) |

**What it does step by step:**
1. `lsof -ti :8001` → finds and prints the PID using port 8001 (e.g. `26190`)
2. `|` pipes that PID to `xargs`
3. `xargs kill -9 26190` → kills that process

Equivalent manual version:
```bash
lsof -ti :8001   # prints: 26190
kill -9 26190    # kills it
```

**When to use:** When you get `ERROR: [Errno 48] Address already in use` starting a server.
