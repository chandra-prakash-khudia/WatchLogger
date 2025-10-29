import fs from "fs/promises";
import fetch from "node-fetch";
import { runCommand } from "../utils/execHelper.js";

const CHROME_CMD = "google-chrome";
const FIREFOX_CMD = "firefox";

export async function startBrowser(browser, url) {
  validateBrowser(browser);

  const cmd = browser === "chrome" ? CHROME_CMD : FIREFOX_CMD;
  const port = 9922;
  const dir = `/tmp/${cmd}-1234`;

  await runCommand(`${cmd} --user-data-dir=${dir} --remote-debugging-port=${port} ${url}`);

  return { success: true, profileDir: dir, port };
}

export async function stopBrowser(browser) {
  validateBrowser(browser);

  const cmd = browser === "chrome" ? "chrome" : "firefox";
  await runCommand(`pgrep ${cmd} | xargs kill -9`);

  return { success: true, message: "Browser stopped" };
}

export async function cleanProfile(profileDir) {
  await fs.rm(profileDir, { recursive: true, force: true });
  return { success: true, message: "Profile cleaned" };
}

export async function getActiveUrl(browser, port) {
  if (browser !== "chrome") {
    throw new Error("Active URL fetch supported only for Chrome");
  }

  const response = await fetch(`http://localhost:${port}/json/list`);
  const tabs = await response.json();
  const activeTab = tabs.find(
    (tab) => tab.type === "page" && !tab.url.startsWith("chrome://")
  );

  return { success: true, url: activeTab?.url || "" };
}

function validateBrowser(browser) {
  if (!["chrome", "firefox"].includes(browser)) {
    throw new Error("Invalid browser. Allowed: chrome, firefox");
  }
}
