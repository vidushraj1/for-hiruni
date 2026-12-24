// ============================================================
// WIRED MEDIA CONFIG FOR YOUR 7 CHRISTMAS MEMORIES + SONG
// ============================================================
// Put these exact 8 files inside: src/assets/christmas/
//   - image1.jpg through image7.jpg
//   - christmas-song.mp3  (rename your Christmas audio track to this)

import bgMusic from '../assets/christmas/christmas-song.mp3';
import image1 from '../assets/christmas/image1.jpg';
import image2 from '../assets/christmas/image2.jpg';
import image3 from '../assets/christmas/image3.jpg';
import image4 from '../assets/christmas/image4.jpg';
import image5 from '../assets/christmas/image5.jpg';
import image6 from '../assets/christmas/image6.jpg';
import image7 from '../assets/christmas/image7.jpg';

export const BG_MUSIC_SRC = bgMusic;

export const CHRISTMAS_MEMORIES = [
  {
    id: 1,
    type: 'image',
    src: image7,
    title: 'Where It All Started',
    date: 'Memory 01',
    caption:
      'Right where God quietly crossed our paths — from that very first message to looking for your smile at church every Sunday.',
    ornamentColor: '#E11D48',
    pos: { x: 50, y: 27 },
    emoji: '⛪',
  },
  {
    id: 2,
    type: 'image',
    src: image6,
    title: 'Serving Side by Side',
    date: 'Memory 02',
    caption:
      'My favourite part of Sundays — serving in God’s house and still finding a quiet moment to steal a smile with you.',
    ornamentColor: '#F59E0B',
    pos: { x: 37, y: 40 },
    emoji: '✨',
  },
  {
    id: 3,
    type: 'image',
    src: image4,
    title: 'Late-Night Calls & “I Miss You”',
    date: 'Memory 03',
    caption:
      'Earphones in, talking past midnight until our phones went off — hours that felt like minutes because it was you.',
    ornamentColor: '#F472B6',
    pos: { x: 63, y: 43 },
    emoji: '🌙',
  },
  {
    id: 4,
    type: 'image',
    src: image1,
    title: 'Car Rides, Smiles & Stitch',
    date: 'Memory 04',
    caption:
      'You, your Stitch, and that smile that turns every single drive with you into my favourite place to be.',
    ornamentColor: '#FBBF24',
    pos: { x: 30, y: 57 },
    emoji: '🚗',
  },
  {
    id: 5,
    type: 'image',
    src: image5,
    title: 'Never Letting Go',
    date: 'Memory 05',
    caption:
      'Holding your hand feels like peace. No matter what comes our way, I am never letting go of you, mage pana.',
    ornamentColor: '#FB7185',
    pos: { x: 52, y: 56 },
    emoji: '🤍',
  },
  {
    id: 6,
    type: 'image',
    src: image2,
    title: 'Kisses on Your Soft Hands',
    date: 'Memory 06',
    caption:
      'The way you look at me in this photo makes my whole heart melt — my precious Thangakutty forever.',
    ornamentColor: '#E11D48',
    pos: { x: 70, y: 62 },
    emoji: '💎',
  },
  {
    id: 7,
    type: 'image',
    src: image3,
    title: 'Our First Christmas Together',
    date: 'Dec 25, 2026',
    caption:
      'Right here, with your head on my shoulder, feels like home. Merry First Christmas, my Ellie — here’s to forever.',
    ornamentColor: '#FDE047',
    pos: { x: 46, y: 73 },
    emoji: '🎄',
  },
];

export const TIMELINE_MILESTONES = [
  {
    id: 'front-tent',
    date: 'April 4, 2026',
    badge: '⛪',
    title: '“You are in front tent yeah?”',
    text: 'One simple text after church — neither of us knew God was quietly writing our story.',
  },
  {
    id: 'singlish-deal',
    date: 'April 13, 2026',
    badge: '🤝',
    title: 'The Singlish & Tamil Deal',
    text: 'I started practicing Singlish just to talk to you, teased my “Assistant Chef,” and found out we both love Kottu.',
  },
  {
    id: 'two-websites',
    date: 'June & July 2026',
    badge: '💌',
    title: 'Two Websites & 9 hrs 03 mins',
    text: 'From the apology letter you read so many times, to our date site, to talking for 9 hours and 3 minutes straight.',
  },
  {
    id: 'first-christmas',
    date: 'December 25, 2026',
    badge: '🎄',
    title: 'Our First Christmas Together',
    text: 'Through every high and every test, God brought us here — celebrating our very first Christmas as Manny & Ellie.',
  },
];

export const TRIVIA_QUESTIONS = [
  {
    id: 'q1',
    question: 'In my very first message to you on April 4, where did I ask if you were?',
    options: ['Choir balcony', 'Front tent', 'Church cafeteria', 'Car park'],
    correctIndex: 1,
    rightReply: 'Yaaas mage pana! Front tent — where it all began! ⛪✨',
    wrongReply: 'Aiyooo baba, amataka unada? It was the Front tent! 😂💗',
  },
  {
    id: 'q2',
    question: 'What was our legendary record phone call time back in July?',
    options: ['2 hours 15 mins', '5 hours flat', '9 hours and 3 minutes', '12 hours'],
    correctIndex: 2,
    rightReply: '9 hours and 3 minutes! And I could still talk to you 24 hours baba 🥰❤️',
    wrongReply: 'Hehe nope! It was a crazy 9 hours and 3 minutes! 📞💗',
  },
  {
    id: 'q3',
    question: 'What is the real meaning of “Thangakutty” that I love calling you?',
    options: ['My golden treasure', 'Angry bird', 'Assistant chef', 'Vanilla ice cream'],
    correctIndex: 0,
    rightReply: 'Correct mage Thangakutty! My golden treasure forever 💎❤️',
    wrongReply: 'Haha close, you are my favourite angry bird too — but it means “My golden treasure”! 💎😘',
  },
];

export const WISH_PRESETS = [
  { label: 'Kottu & Vanilla Ice Cream Date', emoji: '🍦' },
  { label: 'More Church Sundays Together', emoji: '⛪' },
  { label: 'A Long Road Trip Together', emoji: '🚗' },
  { label: 'Cooking Together (Head Chef!)', emoji: '🍝' },
];