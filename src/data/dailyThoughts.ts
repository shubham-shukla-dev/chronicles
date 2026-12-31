export interface DailyThought {
  quote: string;
  author: string;
}

export const DAILY_THOUGHTS: DailyThought[] = [
  { quote: 'The road is hard. Keep walking.', author: 'Chronicles · Field Note 01' },
  { quote: 'Progress is slow. Stay devoted.', author: 'Chronicles · Field Note 02' },
  { quote: 'The climb is steep. Keep climbing.', author: 'Chronicles · Field Note 03' },
  { quote: 'The journey is yours. Walk it well.', author: 'Chronicles · Field Note 04' },
  { quote: 'No rush. No retreat.', author: 'Chronicles · Field Note 05' },
  { quote: 'The days are long. Make them count.', author: 'Chronicles · Field Note 06' },
  { quote: 'The goal is distant. Stay the course.', author: 'Chronicles · Field Note 07' },
  { quote: 'Storms will come. Stand your ground.', author: 'Chronicles · Field Note 08' },
  { quote: 'The work is hard. Become harder to stop.', author: 'Chronicles · Field Note 09' },
  { quote: 'One step at a time. No looking back.', author: 'Chronicles · Field Note 10' },
  { quote: 'The future is uncertain. Move forward anyway.', author: 'Chronicles · Field Note 11' },
  { quote: 'The seeds take time. Keep watering.', author: 'Chronicles · Field Note 12' },
  { quote: "The mountain won't move. You must climb.", author: 'Chronicles · Field Note 13' },
  { quote: 'Some days are heavy. Carry on.', author: 'Chronicles · Field Note 14' },
  { quote: 'The journey tests you. Let it shape you.', author: 'Chronicles · Field Note 15' },
  { quote: 'The world is loud. Keep your direction.', author: 'Chronicles · Field Note 16' },
  { quote: 'The reward takes time. So does greatness.', author: 'Chronicles · Field Note 17' },
  { quote: 'There is no shortcut. Walk the distance.', author: 'Chronicles · Field Note 18' },
  { quote: 'The night is long. Morning will come.', author: 'Chronicles · Field Note 19' },
  { quote: "The path won't always be clear. Keep moving.", author: 'Chronicles · Field Note 20' },
  { quote: 'Let the days pass. Let the effort remain.', author: 'Chronicles · Field Note 21' },
  { quote: 'Be patient with the journey. Be honest with the work.', author: 'Chronicles · Field Note 22' },
  { quote: 'You may walk alone. Walk with purpose.', author: 'Chronicles · Field Note 23' },
  { quote: 'The destination matters. So does every step.', author: 'Chronicles · Field Note 24' },
  { quote: "Life won't wait. Begin where you stand.", author: 'Chronicles · Field Note 25' },

  // Original quiet discipline reflections
  { quote: 'Doubt makes noise. Quiet work answers.', author: 'Chronicles · Field Note 26' },
  { quote: 'Cold mornings test the promise. Keep going anyway.', author: 'Chronicles · Field Note 27' },
  { quote: 'No witness is required for honest effort.', author: 'Chronicles · Field Note 28' },
  { quote: 'Confusion fades where attention stays.', author: 'Chronicles · Field Note 29' },
  { quote: 'Small discipline today saves regret tomorrow.', author: 'Chronicles · Field Note 30' },
  { quote: 'The ridge hides the summit until you earn the turn.', author: 'Chronicles · Field Note 31' },
  { quote: 'Complexity bends when you refuse to skim.', author: 'Chronicles · Field Note 32' },
  { quote: 'Do not trade calm craftsmanship for loud haste.', author: 'Chronicles · Field Note 33' },
  { quote: 'Every clean hour leaves the next day lighter.', author: 'Chronicles · Field Note 34' },
  { quote: 'Fatigue speaks first. Resolve speaks last.', author: 'Chronicles · Field Note 35' },
  { quote: 'Build foundations strong enough that storms sound dull.', author: 'Chronicles · Field Note 36' },
  { quote: 'Work by conviction, not by mood.', author: 'Chronicles · Field Note 37' },
  { quote: 'Hard questions do not rush. Neither should clear thinking.', author: 'Chronicles · Field Note 38' },
  { quote: 'Leave shortcuts to passersby. Master the craft.', author: 'Chronicles · Field Note 39' },
  { quote: 'Distance teaches patience faster than ambition ever will.', author: 'Chronicles · Field Note 40' },
  { quote: 'Even unseen bricks hold heavy arches.', author: 'Chronicles · Field Note 41' },
  { quote: 'Hold your own standard when nobody checks the margin.', author: 'Chronicles · Field Note 42' },
  { quote: 'A steady pace finishes hills that sprinting abandons.', author: 'Chronicles · Field Note 43' },
  { quote: 'Let slow improvements compound out of sight.', author: 'Chronicles · Field Note 44' },
  { quote: 'Earn rest honestly. Wake with clean intent.', author: 'Chronicles · Field Note 45' },
  { quote: 'What feels ordinary today becomes your edge next year.', author: 'Chronicles · Field Note 46' },
  { quote: 'Do not bargain with laziness on the final climb.', author: 'Chronicles · Field Note 47' },
  { quote: 'The fog lifts for those who kept their footing.', author: 'Chronicles · Field Note 48' },
  { quote: 'Craft lives inside the details you refused to fake.', author: 'Chronicles · Field Note 49' },
  { quote: 'Stay a learner long after comfort arrives.', author: 'Chronicles · Field Note 50' },
  { quote: 'Sharpen the fundamentals before chasing the horizon.', author: 'Chronicles · Field Note 51' },
  { quote: 'The heavy pack feels lighter once your rhythm settles.', author: 'Chronicles · Field Note 52' },
  { quote: 'Speak less of next year. Finish today well.', author: 'Chronicles · Field Note 53' },
  { quote: 'Pressure only reveals what daily habits already decided.', author: 'Chronicles · Field Note 54' },
  { quote: 'Keep your roots deep while seasons turn noisy.', author: 'Chronicles · Field Note 55' },
  { quote: 'No uphill is wasted that strengthens your stride.', author: 'Chronicles · Field Note 56' },
  { quote: 'Guard your mornings; the rest of the day follows.', author: 'Chronicles · Field Note 57' },
  { quote: 'Clarity is earned after the third revision, rarely before.', author: 'Chronicles · Field Note 58' },
  { quote: 'Walk past applause toward cleaner execution.', author: 'Chronicles · Field Note 59' },
  { quote: 'End every evening proud of what held true.', author: 'Chronicles · Field Note 60' },
];

export function getThoughtIndexForDate(date: Date, total = DAILY_THOUGHTS.length): number {
  const localMidnightUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const dayNumber = Math.floor(localMidnightUtc / 86_400_000);
  return ((dayNumber % total) + total) % total;
}
