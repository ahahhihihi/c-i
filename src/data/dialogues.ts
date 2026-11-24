/**
 * The people I interviewed, and what they said.
 * Each answer has an `id`. Its audio file, if there is one, is
 * public/audio/<id>.mp3 (see src/voice.ts and audio/README.md).
 */

export interface Answer {
  /** Stable id, e.g. 'chen-wei-2'. Also the audio file name. */
  id: string;
  q: string;
  a: string;
  /** One plain sentence: what this answer shows. */
  takeaway?: string;
  /** Research code tags. */
  codes?: string[];
}

export interface NPCData {
  id: string;
  name: string;
  role: string;
  questions: Answer[];
}

export const NPCS: NPCData[] = [
  {
    id: 'chen-wei',
    name: 'Chen Wei',
    role: 'Plays fighting games at Street Jiliehuo',
    questions: [
      {
        id: 'chen-wei-1',
        q: "What's special about the machines here?",
        a: "This is a real arcade cabinet running Street Fighter III, with real Sanwa buttons. A phone can't copy how fast these buttons react, or how they feel when you press them. That's why I still come here.",
        takeaway: 'Arcades still have one thing a phone can\'t copy: real buttons.',
        codes: ['Skill', 'Hardware'],
      },
      {
        id: 'chen-wei-2',
        q: 'How much do you spend?',
        a: "About 50 to 60 yuan a night. If I keep winning, one token can last twenty minutes, because the winner keeps playing. Nobody talks much. If you want the next game, you put your coin on the screen.",
        takeaway: 'Money gets you a turn. Your skill decides how long it lasts.',
        codes: ['Spending', 'Value'],
      },
      {
        id: 'chen-wei-3',
        q: 'What do you think of phone games?',
        a: "Phone games like Honor of Kings feel like fast food to me. You log in every day and buy skins. Here, every combo comes from your own hands. Nobody can pay to beat you.",
        takeaway: 'For players like Chen Wei, a fair fight is part of what they pay for.',
        codes: ['Paying to win'],
      },
    ],
  },
  {
    id: 'xiao-mei',
    name: 'Xiao Mei',
    role: 'Visitor at Fengyun Zaiqi',
    questions: [
      {
        id: 'xiao-mei-1',
        q: 'Why do you play the claw machines?',
        a: "We spent 100 yuan trying to win a Sanrio toy that costs 15 yuan online. We didn't really care about the toy. We cared about those few seconds when the claw lifts it, it shakes, and it almost falls. That feeling was worth the money.",
        takeaway: 'People pay for the almost-win more than for the toy.',
        codes: ['Feelings', 'Near miss'],
      },
      {
        id: 'xiao-mei-2',
        q: 'How do you pay?',
        a: "Every machine has a QR code. You scan it with WeChat Pay, and 6 yuan gives you two tries. You never touch real money, so it doesn't feel like spending. It's very easy.",
        takeaway: 'When paying is this easy, people spend faster.',
        codes: ['Easy payment'],
      },
      {
        id: 'xiao-mei-3',
        q: "Why don't you play the fighting games?",
        a: "The fighting games look scary. People hit the buttons really fast, and nobody explains anything. With a claw machine you know what to do right away, so people spend more there.",
        takeaway: 'Claw machines are easy to understand, so new visitors spend more on them.',
        codes: ['Easy to start'],
      },
    ],
  },
  {
    id: 'zhang-ming',
    name: 'Zhang Ming',
    role: 'Parent at Castle in the Sky',
    questions: [
      {
        id: 'zhang-ming-1',
        q: 'How do the tokens and marbles work?',
        a: "Tokens go fast on the three-minute ride games. Marbles last much longer. I pay 20 yuan for 200 steel marbles, and my son plays for 45 minutes. He feels like he wins every marble himself.",
        takeaway: 'With marbles, parents are really buying time.',
        codes: ['Time', 'Spending'],
      },
      {
        id: 'zhang-ming-2',
        q: 'Why do you like the arcade more than phone games?',
        a: "I don't let him play gacha games at home. The small payments add up, and you don't notice. Here I spend 67 yuan and that's it. He runs around, uses his hands, and saves paper tickets for an eraser worth two yuan. I can see where the money goes.",
        takeaway: 'Parents feel safer when they can see the limit on spending.',
        codes: ['Family'],
      },
    ],
  },
  {
    id: 'mr-zhou',
    name: 'Mr. Zhou',
    role: 'Spends ¥15,000 to 30,000 a month on a strategy game',
    questions: [
      {
        id: 'mr-zhou-1',
        q: 'How much do you spend on games?',
        a: "Between 15,000 and 30,000 yuan a month. In big castle battles, the top players in my alliance spend 100,000. My hands aren't fast enough for games like Honor of Kings. What I have is money. In a strategy game, money makes your army faster and stronger, and it gets you more land.",
        takeaway: 'In strategy games, spending money is how you compete.',
        codes: ['Big spenders', 'Paying to win'],
      },
      {
        id: 'mr-zhou-2',
        q: 'How does your alliance work?',
        a: "When I buy a 648 yuan pack, all 200 people in my alliance get a gift chest. The free players give us numbers. They guard and they scout. The big spenders give the power, and pay for everyone. It feels like running a company on my phone.",
        takeaway: 'Big spenders and free players need each other.',
        codes: ['Groups'],
      },
    ],
  },
  {
    id: 'alex',
    name: 'Alex',
    role: 'Plays Honor of Kings',
    questions: [
      {
        id: 'alex-1',
        q: 'Why is Honor of Kings so popular?',
        a: "When you meet someone new, you add each other on WeChat. Soon someone asks, what's your rank in Kings? Let's play together. Everybody plays it. As long as Tencent owns WeChat, I don't see anything replacing it.",
        takeaway: 'Honor of Kings is part of social life, because it is tied to WeChat.',
        codes: ['Friends', 'WeChat'],
      },
      {
        id: 'alex-2',
        q: 'Do skins make you stronger?',
        a: "On paper, a skin only adds a little, like 10 attack. But some of the best skins also make your moves come out faster. Han Xin's Street Haunter skin feels lighter, and it reacts a bit quicker than the normal look. So you pay for an edge, even though they sell it as a look.",
        takeaway: 'Some skins that are sold as looks also help you play better.',
        codes: ['Skins', 'Paying to win'],
      },
      {
        id: 'alex-3',
        q: 'What keeps you playing?',
        a: "The game matches you so you win about half the time. After a few losses you feel stressed, and you don't want to go to bed after losing a star. So at 2 AM you're still playing, trying to get your rank back.",
        takeaway: 'Winning half the time makes every loss a reason to play one more game.',
        codes: ['Coming back'],
      },
    ],
  },
  {
    id: 'yuki',
    name: 'Yuki',
    role: 'Plays Genshin Impact and Fantasy Westward Journey',
    questions: [
      {
        id: 'yuki-1',
        q: 'Why do you like Genshin Impact?',
        a: "Genshin is where I go to relax and look at beautiful things. I spend money on a character because I love their story. HoYoverse spends six weeks on each character's music and story. By the day they come out, I already want them, even if they're weak in battle.",
        takeaway: 'Players pay because they love a character.',
        codes: ['Story'],
      },
      {
        id: 'yuki-2',
        q: 'What about Fantasy Westward Journey?',
        a: "Fantasy Westward Journey is more like a market. When I buy top gear on NetEase's trading site for 8,000 yuan, I think of it as saving. Two years later, I can sell it again.",
        takeaway: 'In some games, items keep their value and you can sell them later.',
        codes: ['Value', 'Trading'],
      },
      {
        id: 'yuki-3',
        q: 'How are arcades different?',
        a: "At an arcade, nothing stays with you. When your credits run out, the machine starts over. I want a world that keeps my story and my items for years.",
        takeaway: "Phone RPGs keep your progress for years. Arcades can't do that.",
        codes: ['Saved progress'],
      },
    ],
  },
  {
    id: 'manager-liu',
    name: 'Manager Liu',
    role: 'Looks after the machines at a Shanghai arcade',
    questions: [
      {
        id: 'manager-liu-1',
        q: 'Do the old fighting machines make money?',
        a: "Not much. A good player can stay on Street Fighter for an hour with three tokens. We keep those machines mostly because they make the place feel like a real arcade.",
        takeaway: 'Skill machines earn little. They stay because they set the mood.',
        codes: ['Money per machine'],
      },
      {
        id: 'manager-liu-2',
        q: 'How do claw machines really work?',
        a: "Claw machines have a payout setting. The technician picks a number, for example one win in 18 tries. The claw grabs with full power. Then at the top, the power drops by half, so the toy falls. Only when the count is reached does the claw hold on all the way.",
        takeaway: 'The owner sets the odds. Skill matters very little.',
        codes: ['Set odds'],
      },
      {
        id: 'manager-liu-3',
        q: 'Has phone payment changed the arcade?',
        a: "Scanning to pay means less stealing and fewer staff. But we lost the sound. When fifty brass tokens fall into a metal tray, everyone on the floor turns to look. That was the best advert we had.",
        takeaway: 'QR payment saved money, but it took away the sound that pulled people in.',
        codes: ['Sound', 'Easy payment'],
      },
    ],
  },
  {
    id: 'dev-zhang',
    name: 'Developer Zhang',
    role: 'Makes small games in Shanghai',
    questions: [
      {
        id: 'dev-zhang-1',
        q: 'What is the hardest part of making games in China?',
        a: "Getting a license to sell the game. The government office that gives them out checks everything, and it can take eighteen months. A team of five with money for twelve months can run out before the license comes.",
        takeaway: 'Waiting for a license can take longer than a small team can afford.',
        codes: ['Rules'],
      },
      {
        id: 'dev-zhang-2',
        q: 'How do small teams sell games without a license?',
        a: "Most of us use Steam. It sells games all over the world, and it doesn't need a Chinese license. More than 75 percent of our players are in China, but the money comes in from outside.",
        takeaway: 'Steam lets small Chinese teams reach Chinese players without a license.',
        codes: ['Steam'],
      },
      {
        id: 'dev-zhang-3',
        q: 'How is AI changing your work?',
        a: "We use AI for quick drawings and for translating text. It saves us about 40 percent of the time. But AI can't make a fight feel fair or fun. And investors now only want games that keep selling things every week.",
        takeaway: 'AI saves time, but most money now goes to games that sell things all the time.',
        codes: ['AI', 'Money'],
      },
    ],
  },
];

/** Find one answer by id, e.g. quote('alex-2'). */
export function answer(id: string): Answer {
  for (const n of NPCS) {
    const a = n.questions.find(q => q.id === id);
    if (a) return a;
  }
  throw new Error(`No answer with id ${id}`);
}

/** Name of the person who gave an answer. */
export function speakerOf(id: string): NPCData {
  const n = NPCS.find(p => p.questions.some(q => q.id === id));
  if (!n) throw new Error(`No speaker for ${id}`);
  return n;
}
