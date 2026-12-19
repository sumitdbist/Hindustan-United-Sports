// Most website wording lives here. Contact details, the main photo, gallery and coaches are edited in the admin panel. Photos are in client/public/photos.
export const photo = (name) => `/photos/${name}.webp`;
export const whatsapp = (text = "Hi, I'd like to book a free trial") => `https://wa.me/917622856323?text=${encodeURIComponent(text)}`;
export const PHONE = '+91 76228 56323';
export const PHONE_LINK = 'tel:+917622856323';
export const INSTAGRAM = 'https://www.instagram.com/hindustanunitedacademy';

export const nav = [
  ['Programs', '/#programs'],
  ['Grounds', '/#grounds'],
  ['Coaches', '/#coaches'],
  ['Drills', '/drills'],
];

export const welcome = [
  {
    title: 'Built on passion. Trained with precision.',
    text: 'Hindustan United Sports is a Vadodara-based football coaching academy dedicated to developing complete footballers. We combine modern training methodologies, licensed coaching, and four professional grounds to give every player the platform they deserve.',
    left: { img: 'photo_01', tag: 'Training', text: 'Every touch counts' },
    right: { img: 'photo_07', tag: 'Team talk', text: 'Every session starts together' },
  },
  {
    title: 'Licensed coaching',
    text: 'Train under AIFF C & D-licensed football coaches with structured, age-appropriate curriculums.',
    left: { img: 'photo_06', tag: 'Match play', text: 'Learning the game by playing it' },
    right: { img: 'photo_10', tag: 'Training', text: 'Listening to the coach' },
  },
  {
    title: 'Player development',
    text: 'From basic technique to elite tactical awareness, every session is purposeful and measurable.',
    left: { img: 'photo_26', tag: 'Ball mastery', text: 'Confidence on the ball comes first' },
    right: { img: 'photo_18', tag: 'Technique', text: 'Striking through the ball' },
  },
  {
    title: 'Discipline and values',
    text: 'We build athletes and people. Punctuality, teamwork, respect and sportsmanship come first.',
    left: { img: 'photo_25', tag: 'Friendships', text: 'Teammates on and off the pitch' },
    right: { img: 'photo_13', tag: 'Team', text: 'Win or lose, together' },
  },
  {
    title: 'Performance focus',
    text: 'Strength, stamina, agility and football-specific conditioning baked into every program.',
    left: { img: 'photo_17', tag: 'Conditioning', text: 'Putting in the work' },
    right: { img: 'photo_03', tag: 'Match play', text: 'Training at match speed' },
  },
];

// Program and ground names must match server/src/models.js.
export const programs = [
  { name: 'Junior Foundation', tab: 'Ages 5–9', img: 'photo_16', line: 'A fun first step into football for young players.', points: ['Fun-first ball mastery', 'Coordination and motor skills', 'Intro to team play'] },
  { name: 'Youth Development', tab: 'Ages 10–14', img: 'photo_02', line: 'Sharper technique and a first real understanding of the game.', points: ['Technical refinement', 'Positional understanding', 'Small-sided games and tactics'] },
  { name: 'Elite & Competitive', tab: 'Ages 15+', img: 'photo_09', line: 'High-intensity training for players who want to compete.', points: ['High-intensity training', 'Match preparation', 'Trial and scout exposure'] },
  { name: 'Strength & Conditioning', tab: 'All ages', img: 'photo_17', line: 'Football fitness that builds speed and helps prevent injuries.', points: ['Football-specific fitness', 'Injury prevention', 'Speed, agility and stamina'] },
];

const map = (q) => `https://maps.google.com/?q=${encodeURIComponent(q)}`;
export const grounds = [
  { name: 'The Eclipse Sports-2', img: 'ground-eclipse', tag: 'Turf, floodlit', map: map('The Eclipse Sports-2 Vadodara') },
  { name: 'Rosary High School Ground', img: 'ground-rosary', tag: 'Full field', map: map('Rosary High School Ground Vadodara') },
  { name: 'Anand Vidya Vihar School Ground', img: 'ground-avv', tag: 'Training ground', map: map('Anand Vidya Vihar School Vadodara') },
  { name: 'Strikers Game Arena', img: 'ground-strikers', tag: 'Premium turf, floodlit', map: map('Strikers Game Arena Vadodara') },
];

export const coaches = [
  { name: 'Coach Shivam', role: 'Head football coach', licence: 'C licence', img: 'coach-shivam', bio: 'Professional football coach focused on player development, technical football training, discipline, stamina, and performance improvement.' },
  { name: 'Coach Karamveer', role: 'Football coach', licence: 'D licence', img: 'coach-karamveer', bio: 'Dedicated football coach focused on fundamentals, football skills, fitness, teamwork, and player growth.' },
];

export const questions = [
  ['How do I improve my shooting?', 'Place targets in the top and bottom corners and take 20 shots from the edge of the box: 10 with the inside of the foot for placement, 10 driven. Keep your standing foot planted and balanced.'],
  ['How do I dribble better?', 'Set up a 10-cone slalom and use both feet. Do 3 sets with close touches, then 3 at full speed. Finish with a 1v1 to keep it realistic.'],
  ['How do I pass better?', 'Work on a triangle passing drill with two partners: one-touch passing for 2 minutes in each direction, then driven long passes. Keep your head up and call before you receive.'],
  ['How do I build stamina?', 'Run intervals: a 40 second sprint, then a 60 second jog, 6 times, 3 days a week. Add small-sided games, which build match fitness better than steady jogging.'],
  ['What should I eat before a match?', 'Eat rice, pasta or oats with lean protein 2 to 3 hours before, and drink plenty of water. Within 45 minutes after, have protein and carbs, such as eggs or chicken with fruit.'],
  ['How do I avoid injuries?', 'Warm up for 10 minutes with leg swings, lunges and high knees. Cool down with a light jog and static stretches. Sleep 8 hours and stay hydrated.'],
  ['How do I get better at tactics and positioning?', 'Stay compact when defending, and look around every few seconds to know where the space and opponents are. Open up your body so you can see the whole pitch when you receive the ball.'],
  ['How do I join the academy?', "Book a free trial with the form on this page, or on WhatsApp at +91 76228 56323. Tell us the player's age and we'll match you to the right program and ground."],
];

export const guides = [
  {
    tab: 'Weekly plan', intro: 'A balanced week of technique, hard work and recovery.',
    cards: [
      { title: 'Days 1–2: First touch and passing', text: 'Receiving the ball well, moving into position and getting the weight of each pass right.', tags: ['90 min', 'Technical'] },
      { title: 'Days 3–4: Small-sided games', text: 'Short matches that train quick changes of direction and playing under pressure.', tags: ['90 min', 'Tactical'] },
      { title: 'Day 5: Speed and agility', text: 'Fast footwork, explosive jumps and straight-line sprints.', tags: ['60 min', 'Conditioning'] },
    ],
  },
  {
    tab: 'Positions', intro: 'What each role needs to do well.',
    cards: [
      { title: 'Defenders', text: 'Win aerial duels, cover the channels and play accurate long passes.', tags: ['Back line'] },
      { title: 'Midfielders', text: 'See space early, intercept often and link defence to attack.', tags: ['Centre of the team'] },
    ],
  },
  {
    tab: 'Diet', intro: 'Eat and drink to keep your energy up and recover faster.',
    cards: [
      { title: 'Before the match: carbohydrates', text: 'Eat complex carbs such as oats and brown grains for steady energy.', tags: ['3 hours before', 'Energy'] },
      { title: 'During the match: fluids', text: 'Keep drinking and replace electrolytes to reduce tiredness and cramps.', tags: ['While playing', 'Hydration'] },
    ],
  },
  {
    tab: '6-month roadmap', intro: 'Step by step, from individual skill to playing as a unit.',
    cards: [
      { title: 'Months 1–2: Ball mastery', text: 'Cut out touch errors with focused individual work on both feet.', tags: ['Phase 1', 'Foundation'] },
      { title: 'Months 3–4: Spatial awareness', text: 'Use those skills in team shape, fast transitions and pressing.', tags: ['Phase 2', 'Team play'] },
    ],
  },
];

export const gallery = [
  ['photo_04', 'A large group of academy players on the turf at night'],
  ['photo_01', 'A player about to strike the ball in training'],
  ['photo_12', 'Our players at the CSA Rising Stars Cup'],
  ['photo_22', 'Players resting on the turf under floodlights'],
  ['photo_26', 'A young player with one foot on the ball'],
  ['photo_11', 'Team photo in sky blue kit'],
  ['photo_03', 'Players chasing the ball in a practice match'],
  ['photo_15', 'Players with families on the ground'],
  ['photo_05', 'Young players in Hindustan United kit'],
  ['photo_27', 'A floodlit training session'],
  ['photo_14', 'A player receiving an award'],
  ['photo_23', 'A player running with the ball in front of a crowd'],
  ['photo_08', 'Players in training bibs'],
  ['photo_25', 'Three young players holding footballs'],
  ['photo_21', 'Training on a school ground'],
  ['photo_09', 'Players together on the turf at night'],
  ['photo_16', 'A young player with the ball under floodlights'],
  ['photo_24', 'A shot in front of the crowd'],
  ['photo_07', 'Players sitting together for a team talk'],
  ['photo_13', 'A young team in front of goal'],
  ['photo_02', 'A player controlling the ball in training'],
  ['photo_18', 'Two players on the turf at night'],
  ['photo_10', 'Players lined up at sunset'],
  ['photo_17', 'A player walking across the turf'],
  ['photo_06', 'Two teams lined up before a practice match'],
];

// Starting values for everything the admin panel can change. The database copy wins once saved.
export const defaultSite = {
  contact: { phone: '+91 76228 56323', whatsapp: '917622856323', instagram: INSTAGRAM },
  hero: {
    title: 'Where future footballers are built',
    text: "Vadodara's premier football coaching academy. Train under licensed coaches across four professional grounds, from first kick to elite performance.",
    image: photo('photo_23'),
    imageAlt: 'A Hindustan United player takes the ball forward in front of a crowd',
  },
  announcement: { on: false, text: '' },
  gallery: gallery.map(([name, alt]) => ({ src: photo(name), alt })),
  coaches: coaches.map(({ name, role, licence, bio, img }) => ({ name, role, licence, bio, image: photo(img) })),
};

export const drillCategories = [
  ['dribbling', 'Dribbling'], ['shooting', 'Shooting'], ['passing', 'Passing'], ['ball-control', 'Ball control'],
  ['speed', 'Speed'], ['agility', 'Agility'], ['stamina', 'Stamina'], ['goalkeeper', 'Goalkeeper'],
  ['defender', 'Defender'], ['midfielder', 'Midfielder'], ['attacker', 'Attacker'], ['gym', 'Gym'],
  ['sc', 'Strength and conditioning'],
];
