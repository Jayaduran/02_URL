import { nanoid } from "nanoid";
import Url from "../models/store.js";


export async function createUrl(req, res) {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: "Missing url in body" });
  if(await Url.findOne({ url })) return res.status(400).json({ error: "URL already exists" });
  
  const id = nanoid(7);
  const shortUrl = `${req.protocol}://${req.get("host")}/api/redirect/${id}`;
  const entry = { id, url, createdAt: new Date().toISOString(), shortUrl };
  try {
    await Url.create(entry);
  } catch (err) {
    console.error("Error creating URL entry:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
  return res.status(201).json({ id, url, shortUrl });
}

export async function getAllUrls(req, res) {
  const items = await Url.find();
  return res.json(items);
}

export async function getUrlById(req, res) {
  const { id } = req.params;
  const entry = await Url.findOne({ id });
  if (!entry) return res.status(404).json({ error: "Not found" });
  return res.json(entry);
}

export async function deleteUrlById(req, res) {
  const { id } = req.params;
  const ok = await Url.findOneAndDelete({ id });
  if (!ok) return res.status(404).json({ error: "Not found" });
  return res.status(204).send();
}

export async function redirectUrl(req, res) {
  const { id } = req.params;
  const entry = await Url.findOne({ id });
  if (!entry) return res.status(404).json({ error: "Not found" });
  return res.redirect(entry.url);
}

export default { createUrl, getAllUrls, getUrlById, deleteUrlById, redirectUrl };
