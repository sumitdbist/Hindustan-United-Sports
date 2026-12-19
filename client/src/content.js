// Most website wording lives here. Contact details, the main photo, gallery and coaches are edited in the admin panel. Photos are in client/public/photos.
export const photo = (name) => `/photos/${name}.webp`;
export const whatsapp = (text = "Hi, I'd like to book a free trial") => `https://wa.me/917622856323?text=${encodeURIComponent(text)}`;
export const PHONE = '+91 76228 56323';
export const PHONE_LINK = 'tel:+917622856323';
export const INSTAGRAM = 'https://www.instagram.com/hindustanunitedacademy';
export const MINI_KICKERS_INSTAGRAM = 'https://www.instagram.com/minikickersindia';
export const COMMUNITY = 'https://chat.whatsapp.com/LN8f5nxmJlVF99zRgkyQpn';
export const EMAIL = 'hindustanunitedsports@gmail.com';
export const SITE_URL = 'https://www.hindustanunitedsports.in';
// Official name first. The others are names people use for us; they feed the structured data, not the visible copy.
export const BRAND = 'Hindustan United Sports';
export const ALTERNATE_NAMES = ['HU', 'Hindustan United', 'HU Sports', 'Hindustan United Academy', 'Hindustan United Sports Academy', 'Hindustan United Sports Football Academy'];

export const nav = [
  ['Community', '/#community'],
  ['Events', '/#sports-management'],
  ['Academy', '/#academy'],
  ['Partner', '/#partner'],
];

// The three parts of Hindustan United Sports, shown under the main photo.
export const pillars = [
  { name: 'Sports community', id: 'community', img: 'photo_04', cta: 'Join the community', text: 'Regular games in football, cricket, pickleball, volleyball and badminton, plus camps, leagues and rides that bring families, schools and clubs together.' },
  { name: 'Sports events and management', id: 'sports-management', img: 'photo_24', cta: 'Plan an event', text: 'Corporate sports days, inter-company leagues and tournaments for clubs, venues and schools, planned and run end to end.' },
  { name: 'Football academy', id: 'academy', img: 'photo_16', cta: 'Explore the academy', text: 'Licensed coaching at six grounds across Vadodara, from Mini Kickers for the youngest to competitive players.' },
];

export const welcome = [
  {
    title: 'Built on passion. Trained with precision.',
    text: 'The Hindustan United Sports football academy is dedicated to developing complete footballers. We combine modern training methodologies, licensed coaching, and six professional grounds to give every player the platform they deserve.',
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
  { name: 'The Eclipse Sports-2', area: 'New Alkapuri', img: 'ground-eclipse', tag: 'Turf, floodlit', map: map('The Eclipse Sports-2 Vadodara') },
  { name: 'Rosary High School Ground', area: 'Pratapgunj', img: 'ground-rosary', tag: 'Full field', map: map('Rosary High School Ground Vadodara') },
  { name: 'Anand Vidya Vihar School Ground', area: 'Harinagar', img: 'ground-avv', tag: 'Training ground', map: map('Anand Vidya Vihar School Vadodara') },
  { name: 'Strikers Game Arena', area: 'Atladra', img: 'ground-strikers', tag: 'Premium turf, floodlit', map: map('Strikers Game Arena Vadodara') },
  // No photos yet for these two: the card shows the crest until one is added to client/public/photos.
  { name: 'The Turf Terra (T3)', area: 'Sevasi', img: null, tag: 'Turf, floodlit', map: map('The Turf Terra T3 Sevasi Vadodara'), address: 'Gotri–Sevasi Road, beside Greenwoods Infinity, near Decathlon, Sevasi' },
  { name: 'JSI Sports Arena', area: 'Bhayli', img: null, tag: 'Turf, floodlit', map: map('JSI Sports Arena Bhayli Vadodara'), address: 'Vibgyor School campus, Padra Road, Bhayli' },
];

export const miniKickers = {
  body: [
    'Mini Kickers is the youngest part of Hindustan United Sports. It is built for children aged 4–9 who are often full of energy and spending too long on screens.',
    'We swap rigid drills for play. Every session builds agility, balance and coordination, then adds plenty of touches on the ball. Children make friends, learn to take turns and leave the pitch wanting to come back. We call it movement before mastery.',
    'In September and October 2026 we ran the first Mini Kickers Football & Movement Camps: two-day camps at five grounds across Vadodara, with batches capped at 18 children per venue so every child gets coach attention. Every child who finished received a medal and a certificate of completion.',
  ],
  points: [
    ['Agility, balance and coordination', 'Fun movement circuits that build confidence and motor skills.'],
    ['Fun-first ball mastery', 'Lots of touches, no long queues.'],
    ['Screen-free social play', 'New friends, teamwork and energy spent in a good way.'],
    ['Small batches', 'A maximum of 18 children per camp venue.'],
    ['Medal and certificate', 'For every child who completes the camp.'],
  ],
  grounds: ['Anand Vidya Vihar (Harinagar)', 'Strikers Game Arena (Atladra)', 'The Eclipse Sports-2 (New Alkapuri)', 'Rosary School Ground (Pratapgunj)', 'The Turf Terra (Sevasi)'],
};

export const management = {
  points: [
    ['Corporate events', 'Sports days, team-building games and employee tournaments in football, cricket, pickleball, volleyball, badminton and more.'],
    ['Corporate leagues', 'Inter-department and inter-company leagues run over weeks, with fixtures, tables and a finals day.'],
    ['League and tournament management', 'For clubs and sports venues, from format and fixtures to referees and results.'],
    ['Venue partnerships', 'We help grounds and turfs fill their slots with leagues, coaching and events.'],
    ['Registrations and communication', 'Entry forms, schedules and updates to every team.'],
    ['On-ground operations', 'Officials, volunteers, equipment, medals, trophies and safety.'],
    ['Branding and content', 'Event identity, posters, photos and reels, plus branding and activation for your sponsors.'],
  ],
};

export const community = {
  body: [
    ['It starts on our grounds.', 'Every week, players train with us at six grounds across the city, from Atladra to New Alkapuri, Harinagar, Pratapgunj, Sevasi and Bhayli. Boys and girls, beginners and competitive players, train side by side.'],
    ['It grows through events.', 'Kids’ camps, leagues, runs and cycling rides bring families, schools and local clubs together, and give people a reason to come back.'],
    ['It keeps going with regular games.', 'We organise regular sporting games across different sports: pickleball, football, cricket, volleyball and badminton. Turn up, meet new people and play.'],
    ['And it stays open.', 'Whether you play, coach, cheer from the sideline or run a ground, there is a place for you in the Hindustan United community.'],
  ],
  points: [
    ['For children', 'Mini Kickers for the youngest, and academy programmes from age 5 upwards.'],
    ['For parents', 'Screen-free weekends, proud moments and a community of families who value sport.'],
    ['For schools and playgroups', 'Football camps and sports days at your campus.'],
    ['For grounds, clubs and coaches', 'Partner with us to fill your pitches and grow the game.'],
  ],
};

// Newest first. Only verified facts; see the content brief for what is still to confirm.
export const events = [
  { name: 'FootieFiesta Corporate Cup', when: 'December 2026', text: 'Office teams swap boardrooms for football boots in Vadodara’s corporate football tournament. The 2026 edition is set for December.' },
  { name: 'Mini Kickers camps', when: 'Sept–Oct 2026', text: 'Two-day football and movement camps for 4 to 6 year olds at five grounds across Vadodara. Every child went home with a medal and a certificate.' },
  { name: 'FootieFiesta Season 4', when: 'Sept–Oct 2026', text: 'Vadodara’s 5v5 interschool football tournament, and Gujarat’s first Net Zero football tournament, at The Turf Terra. Schools competed in Under 12, Under 14 and Under 18. DPS Kalali were crowned champions, with Bhavans School second and Anand Vidya Vihar School third.' },
];
export const eventFigures = [
  ['4', 'seasons of FootieFiesta, Vadodara’s 5v5 interschool football tournament'],
  ['5', 'Mini Kickers camp venues in Sept–Oct 2026'],
];
// Shown until the end of the closing day (India time), then hidden automatically.
export const comingUp = {
  name: 'FootieFiesta Junior League',
  text: '5v5 weekend league for Under 8, Under 10 and Under 12, open to boys and girls from academies, clubs, schools and independent teams. Registrations close 20 December 2026.',
  until: '2026-12-21T00:00:00+05:30',
};

// Questions about the organisation, shown on the home page and used for the FAQ structured data.
export const aboutQuestions = [
  ['What is Hindustan United Sports?', 'Hindustan United Sports (HU) is a sports organisation in Vadodara, Gujarat. It has three parts: a sports community with regular games and events, a sports events and management team for corporate sports days, leagues and tournaments, and a football academy with licensed coaches at six grounds.'],
  ['What does HU stand for?', 'HU is short for Hindustan United. The full name is Hindustan United Sports, and its football academy is the Hindustan United Sports Football Academy.'],
  ['Where is Hindustan United Sports based?', 'In Vadodara, Gujarat. Sessions run at six grounds across the city: The Eclipse Sports-2 (New Alkapuri), Rosary High School Ground (Pratapgunj), Anand Vidya Vihar School Ground (Harinagar), Strikers Game Arena (Atladra), The Turf Terra (Sevasi) and JSI Sports Arena (Bhayli).'],
  ['Does Hindustan United organise corporate sports events?', 'Yes. HU plans and runs corporate sports days, team-building games, inter-department and inter-company leagues, and tournaments in football, cricket, pickleball, volleyball, badminton and more. It also manages leagues and tournaments for clubs, sports venues, schools and community groups.'],
  ['What ages does the football academy coach?', 'Mini Kickers is for children aged 4 to 9. The academy programmes are Junior Foundation (ages 5–9), Youth Development (ages 10–14), Elite & Competitive (ages 15 and over) and Strength & Conditioning (all ages).'],
  ['Who are the coaches?', 'Sessions are led by AIFF C and D licence holders: Coach Shivam, head football coach, and Coach Karamveer, football coach.'],
  ['How do I book a free trial session?', `Fill in the booking form on this page or message us on WhatsApp at ${PHONE}. Tell us the player's age and area, and we will suggest a programme and ground.`],
  ['How do I join the HU sports community?', 'Join the HU Sports Community WhatsApp group from the link on this page. It is open to players of every age, parents, coaches and fans.'],
  ['How do I contact Hindustan United Sports?', `Call or WhatsApp ${PHONE}, email ${EMAIL}, or message @hindustanunitedacademy on Instagram.`],
];

export const partners = [
  ['Corporates', 'Sports days, leagues and tournaments for your teams.'],
  ['Schools and playgroups', 'Football camps and sports days at your campus.'],
  ['Sports venues and clubs', 'Leagues, coaching batches and events at your ground.'],
  ['Brands and sponsors', 'Visibility at our events and with our community.'],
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
    title: 'Bringing Vadodara together through sport',
    text: 'Hindustan United Sports (HU) is a sports community, a sports events team and a football academy, with licensed coaches across six grounds in Vadodara.',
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
