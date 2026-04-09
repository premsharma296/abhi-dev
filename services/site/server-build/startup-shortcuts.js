import * as fs from "node:fs";
import * as readline from "node:readline";
import * as tty from "node:tty";
import { execa } from "execa";
import { getEnv } from "../app/utils/env.server.ts";
const tryRunCommand = async (command, args, input) => {
  try {
    await execa(command, args, input ? { input } : void 0);
    return true;
  } catch {
    return false;
  }
};
const openInBrowser = async (url) => {
  if (process.platform === "darwin") {
    return tryRunCommand("open", [url]);
  }
  if (process.platform === "win32") {
    return tryRunCommand("cmd", ["/c", "start", "", url]);
  }
  return tryRunCommand("xdg-open", [url]);
};
const copyToClipboard = async (value) => {
  if (process.platform === "darwin") {
    return tryRunCommand("pbcopy", [], value);
  }
  if (process.platform === "win32") {
    return tryRunCommand("cmd", ["/c", "clip"], value);
  }
  if (await tryRunCommand("wl-copy", [], value)) {
    return true;
  }
  return tryRunCommand("xclip", ["-selection", "clipboard"], value);
};
const createDefaultHandlers = ({
  localUrl,
  helpMessage,
  restartEnabled = false
}) => ({
  openApp: async () => {
    const opened = await openInBrowser(localUrl);
    if (!opened) {
      console.warn("Unable to open app in your browser.");
    }
  },
  copyUrl: async () => {
    const copied = await copyToClipboard(localUrl);
    if (!copied) {
      console.warn("Unable to copy URL to the clipboard.");
    }
  },
  restartApp: () => {
    if (!restartEnabled) {
      console.warn("Restart shortcut is unavailable in this session.");
      return;
    }
    if (getEnv().NODE_ENV === "development") {
      process.kill(process.pid, "SIGTERM");
      return;
    }
    console.warn("Restart shortcut is only available in development.");
  },
  showHelp: () => {
    console.log(helpMessage);
  },
  exitApp: () => {
    process.kill(process.pid, "SIGINT");
  },
  addNewline: () => {
    process.stdout.write("\n");
  }
});
const normalizeKeyName = (keyName) => keyName.toLowerCase();
const handleShortcutKey = (keyName, handlers) => {
  const normalizedKey = normalizeKeyName(keyName);
  switch (normalizedKey) {
    case "o":
      void handlers.openApp();
      return true;
    case "c":
      void handlers.copyUrl();
      return true;
    case "r":
      handlers.restartApp();
      return true;
    case "h":
      handlers.showHelp();
      return true;
    case "q":
      handlers.exitApp();
      return true;
    case "return":
    case "enter":
      handlers.addNewline();
      return true;
    default:
      return false;
  }
};
const registerStartupShortcuts = ({
  localUrl,
  helpMessage,
  restartEnabled
}) => {
  const env = getEnv();
  if (env.STARTUP_SHORTCUTS === "false") {
    return;
  }
  if (env.NODE_ENV === "production") {
    return;
  }
  if (!process.stdout.isTTY) {
    return;
  }
  const inputStream = process.stdin.isTTY ? process.stdin : (() => {
    if (process.platform === "win32") {
      return null;
    }
    try {
      const fd = fs.openSync("/dev/tty", "r");
      const stream = new tty.ReadStream(fd);
      stream.on("close", () => {
        try {
          fs.closeSync(fd);
        } catch {
        }
      });
      return stream;
    } catch {
      return null;
    }
  })();
  if (!inputStream) {
    console.warn(
      "Unable to enable startup shortcuts because no TTY input is available."
    );
    return;
  }
  if (inputStream !== process.stdin) {
    console.log("Startup shortcuts using /dev/tty for input.");
  }
  readline.emitKeypressEvents(inputStream);
  if (typeof inputStream.setRawMode === "function") {
    inputStream.setRawMode(true);
  }
  inputStream.resume();
  const handlers = createDefaultHandlers({
    localUrl,
    helpMessage,
    restartEnabled
  });
  inputStream.on("error", (error) => {
    console.warn("Startup shortcuts input error:", error);
  });
  inputStream.on("close", () => {
    console.warn("Startup shortcuts input closed.");
  });
  inputStream.on("keypress", (input, key) => {
    if (key?.ctrl && key?.name === "c") {
      handlers.exitApp();
      return;
    }
    const keyName = key?.name ?? input;
    if (!keyName) {
      return;
    }
    handleShortcutKey(keyName, handlers);
  });
};
export {
  handleShortcutKey,
  registerStartupShortcuts
};
//# sourceMappingURL=startup-shortcuts.js.map
