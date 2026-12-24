import mongoose from 'mongoose';

// Anonymous contact clicks. No IP address, name or message is ever stored.
const LeadSchema = new mongoose.Schema({
  site: { type: String, required: true },
  type: { type: String, required: true },
  path: { type: String, default: '/' },
  label: { type: String, default: '' },
  device: { type: String, default: '' },
  at: { type: Date, default: Date.now },
});
LeadSchema.index({ site: 1, at: -1 });

// Local and preview builds write to a separate collection, so tests never mix with real clicks.
const collection = process.env.VERCEL_ENV === 'production' ? 'leads' : 'leads_dev';

export const Lead = mongoose.models.Lead || mongoose.model('Lead', LeadSchema, collection);
