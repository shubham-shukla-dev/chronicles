export interface DailyThought {
  quote: string;
  author: string;
}

export const DAILY_THOUGHTS: DailyThought[] = [
  {
    quote: 'Arise, awake, and stop not until the goal is reached.',
    author: 'Swami Vivekananda',
  },
  {
    quote: 'Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.',
    author: 'Dr. A. P. J. Abdul Kalam',
  },
  {
    quote: 'Do not wait for leaders; do it alone, person to person.',
    author: 'Mother Teresa',
  },
  {
    quote: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
  },
  {
    quote: 'It does not matter how slowly you go as long as you do not stop.',
    author: 'Confucius',
  },
  {
    quote: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
    author: 'Will Durant',
  },
  {
    quote: 'You have power over your mind—not outside events. Realize this, and you will find strength.',
    author: 'Marcus Aurelius',
  },
  {
    quote: 'The impediment to action advances action. What stands in the way becomes the way.',
    author: 'Marcus Aurelius',
  },
  {
    quote: 'First, solve the problem. Then, write the code.',
    author: 'John Johnson',
  },
  {
    quote: 'What I cannot create, I do not understand.',
    author: 'Richard P. Feynman',
  },
  {
    quote: 'Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.',
    author: 'Marie Curie',
  },
  {
    quote: 'You can’t cross the sea merely by standing and staring at the water.',
    author: 'Rabindranath Tagore',
  },
  {
    quote: 'Be the change that you wish to see in the world.',
    author: 'Mahatma Gandhi',
  },
  {
    quote: 'It always seems impossible until it’s done.',
    author: 'Nelson Mandela',
  },
  {
    quote: 'The best way to predict the future is to invent it.',
    author: 'Alan Kay',
  },
  {
    quote: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
  },
  {
    quote: 'A ship in port is safe, but that’s not what ships are built for.',
    author: 'Grace Hopper',
  },
  {
    quote: 'Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.',
    author: 'Albert Einstein',
  },
  {
    quote: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    author: 'Winston S. Churchill',
  },
  {
    quote: 'Believe you can and you’re halfway there.',
    author: 'Theodore Roosevelt',
  },
  {
    quote: 'We can only see a short distance ahead, but we can see plenty there that needs to be done.',
    author: 'Alan Turing',
  },
  {
    quote: 'Knowing is not enough, we must apply. Willing is not enough, we must do.',
    author: 'Bruce Lee',
  },
  {
    quote: 'We suffer more often in imagination than in reality.',
    author: 'Seneca',
  },
  {
    quote: 'No man was ever wise by chance.',
    author: 'Seneca',
  },
  {
    quote: 'Don’t explain your philosophy. Embody it.',
    author: 'Epictetus',
  },
  {
    quote: 'Between stimulus and response there is a space. In that space is our power to choose our response.',
    author: 'Viktor E. Frankl',
  },
  {
    quote: 'Somewhere, something incredible is waiting to be known.',
    author: 'Carl Sagan',
  },
  {
    quote: 'Simplicity is the ultimate sophistication.',
    author: 'Leonardo da Vinci',
  },
  {
    quote: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
  },
  {
    quote: 'Whether you think you can, or you think you can’t—you’re right.',
    author: 'Henry Ford',
  },
  {
    quote: 'Take up one idea. Make that one idea your life—think of it, dream of it, live on that idea.',
    author: 'Swami Vivekananda',
  },
  {
    quote: 'Go confidently in the direction of your dreams. Live the life you have imagined.',
    author: 'Henry David Thoreau',
  },
  {
    quote: 'If I have seen further it is by standing on the shoulders of Giants.',
    author: 'Isaac Newton',
  },
  {
    quote: 'Well done is better than well said.',
    author: 'Benjamin Franklin',
  },
  {
    quote: 'An investment in knowledge pays the best interest.',
    author: 'Benjamin Franklin',
  },
  {
    quote: 'Hardships often prepare ordinary people for an extraordinary destiny.',
    author: 'C. S. Lewis',
  },
  {
    quote: 'Do what you can, with what you have, where you are.',
    author: 'Theodore Roosevelt',
  },
  {
    quote: 'Whatever you are, be a good one.',
    author: 'Abraham Lincoln',
  },
  {
    quote: 'Stay hungry, stay foolish.',
    author: 'Steve Jobs',
  },
  {
    quote: 'Everything you can imagine is real.',
    author: 'Pablo Picasso',
  },
  {
    quote: 'Light tomorrow with today.',
    author: 'Elizabeth Barrett Browning',
  },
  {
    quote: 'Act as if what you do makes a difference. It does.',
    author: 'William James',
  },
];

export function getThoughtIndexForDate(date: Date, total = DAILY_THOUGHTS.length): number {
  const localMidnightUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNumber = Math.floor(localMidnightUtc / 86_400_000);
  return ((dayNumber % total) + total) % total;
}
