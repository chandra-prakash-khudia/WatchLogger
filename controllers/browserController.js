import * as browserService from "../services/browserService.js";

export const startBrowser = async (req, res) => {
  try {
    const { browser, url } = req.query;
    const result = await browserService.startBrowser(browser, url);
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const stopBrowser = async (req, res) => {
  try {
    const { browser } = req.query;
    const result = await browserService.stopBrowser(browser);
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const cleanProfile = async (req, res) => {
  try {
    const { profileDir } = req.query;
    const result = await browserService.cleanProfile(profileDir);
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getActiveUrl = async (req, res) => {
  try {
    const { browser, port } = req.query;
    const result = await browserService.getActiveUrl(browser, port);
    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
