import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';

const { Schema, model } = mongoose;

export const PROGRAMS = ['Junior Foundation', 'Youth Development', 'Elite & Competitive', 'Strength & Conditioning'];
export const GROUNDS = [
  'The Eclipse Sports-2',
  'Rosary High School Ground',
  'Anand Vidya Vihar School Ground',
  'Strikers Game Arena',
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
