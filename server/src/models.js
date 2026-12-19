import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';

const { Schema, model } = mongoose;

export const PROGRAMS = ['Junior Foundation', 'Youth Development', 'Elite & Competitive', 'Strength & Conditioning'];
export const GROUNDS = [
  'The Eclipse Sports-2',
  'Rosary High School Ground',
  'Anand Vidya Vihar School Ground',
  'Strikers Game Arena',
  'The Turf Terra (T3)',
  'JSI Sports Arena',
];
export const TRIAL_STATUSES = ['new', 'contacted', 'booked', 'closed'];

const text = (label, max) => ({
  type: String,
  trim: true,
  required: [true, `Enter ${label}.`],
  maxlength: [max, `Keep ${label} under ${max} characters.`],
});

const phone = {
  type: String,
  required: [true, 'Enter a phone number.'],
  set: (v) => String(v).replace(/[\s()-]/g, ''),
  match: [/^\+?\d{10,13}$/, 'Enter a valid phone number, for example 98765 43210.'],
};

export const Trial = model('Trial', new Schema({
  playerName: text("the player's name", 80),
  age: {
    type: Number,
    required: [true, "Enter the player's age."],
    min: [4, 'Our youngest group starts around age 5. Call us for younger players.'],
    max: [70, 'Check the age entered.'],
  },
  phone,
  program: { type: String, enum: { values: PROGRAMS, message: 'Choose a program from the list.' }, required: [true, 'Choose a program.'] },
  ground: { type: String, enum: { values: [...GROUNDS, ''], message: 'Choose a ground from the list.' }, default: '' },
  message: { type: String, trim: true, maxlength: [600, 'Keep the message under 600 characters.'], default: '' },
  status: { type: String, enum: TRIAL_STATUSES, default: 'new', index: true },
}, { timestamps: true }).index({ createdAt: -1 }));

const image = {
  type: String,
  match: [/^(\/photos\/[\w-]+\.webp|\/api\/photos\/[0-9a-f-]{36})$/, 'Choose a photo again.'],
};

// Photos uploaded in the admin panel. Kept small: the panel shrinks them before upload.
export const Photo = model('Photo', new Schema({
  _id: { type: String, default: randomUUID },
  data: Buffer,
  type: { type: String, enum: ['image/jpeg', 'image/png', 'image/webp'] },
}, { timestamps: true }));

// One document holds everything the admin panel can change on the website.
export const Setting = model('Setting', new Schema({
  _id: String,
  contact: {
    phone: { type: String, trim: true, maxlength: 30, match: [/^\+?[\d ()-]{8,20}$/, 'Enter a phone number, for example +91 76228 56323.'] },
    whatsapp: { type: String, trim: true, match: [/^\d{10,15}$/, 'Enter the WhatsApp number with country code and digits only, for example 917622856323.'] },
    instagram: { type: String, trim: true, maxlength: 200, match: [/^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/, 'Enter the full Instagram link, for example https://www.instagram.com/hindustanunitedacademy'] },
  },
  hero: {
    title: { type: String, trim: true, required: [true, 'Enter a headline.'], maxlength: [70, 'Keep the headline under 70 characters.'] },
    text: { type: String, trim: true, maxlength: [220, 'Keep the text under 220 characters.'] },
    image: { ...image, required: [true, 'Choose a main photo.'] },
    imageAlt: { type: String, trim: true, maxlength: 160 },
  },
  announcement: {
    on: Boolean,
    text: { type: String, trim: true, maxlength: [140, 'Keep the announcement under 140 characters.'] },
  },
  gallery: { type: [{ _id: false, src: { ...image, required: true }, alt: { type: String, trim: true, maxlength: [160, 'Keep the description under 160 characters.'] } }], validate: [(v) => v.length <= 80, 'The gallery can hold up to 80 photos.'] },
  coaches: { type: [{
    _id: false,
    name: { type: String, trim: true, required: [true, "Enter the coach's name."], maxlength: 60 },
    role: { type: String, trim: true, maxlength: 60 },
    licence: { type: String, trim: true, maxlength: 40 },
    bio: { type: String, trim: true, maxlength: [300, 'Keep the description under 300 characters.'] },
    image: { ...image, required: [true, 'Add a photo of the coach.'] },
  }], validate: [(v) => v.length <= 12, 'Up to 12 coaches.'] },
  passwordHash: String,
  passwordVersion: { type: Number, default: 0 },
}, { timestamps: true }));

export const Drill = model('Drill', new Schema({
  slug: { type: String, unique: true, required: true },
  category: { type: String, index: true, required: true },
  skill: String,
  title: String,
  desc: String,
  minutes: String,
  level: String,
  positions: String,
  steps: [String],
}));

// Random ids: these are the only key to a player's plan or report, so they must not be guessable.
const _id = { type: String, default: randomUUID };

export const PlanPlayer = model('PlanPlayer', new Schema({
  _id,
  name: text('your name', 80),
  phone,
  dob: text('a date of birth', 30),
  city: text('your city', 80),
  completedDays: { type: [Number], default: [] },
  lastCompletedAt: { type: Date, default: null },
}, { timestamps: true }).index({ phone: 1, name: 1 }, { unique: true }));

export const Report = model('Report', new Schema({
  _id,
  player_name: { type: String, trim: true, maxlength: 80 },
  age_group: { type: String, maxlength: 60 },
  position: { type: String, maxlength: 60 },
  test_date: { type: String, maxlength: 30 },
  ground: { type: String, maxlength: 120 },
  raw: { type: Map, of: Number },
  scores: {
    pace: Number, agility: Number, dribbling: Number, passing: Number, stamina: Number, ovr: Number,
    band: { type: String, maxlength: 60 },
  },
}, { timestamps: true }));
