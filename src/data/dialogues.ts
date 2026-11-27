/**
 * The people I met, and what they said.
 * Each answer has an `id`. Its audio file, if there is one, is
 * audio/<id>.mp3 (see src/speech.ts and audio/README.md).
 */

export interface Answer {
  /** Stable id, e.g. 'chen-wei-2'. Also the audio file name. */
  id: string;
  q: string;
  a: string;
  /** One plain sentence: what this answer shows. */
  takeaway?: string;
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
        q: 'Why do you still play here instead of on your phone?',
        a: "These cabinets are old, but the buttons are Sanwa, and they answer the instant you touch them. When I land a combo here, it came out of my hands. A phone screen can't give me that, and no amount of money can buy it.",
        takeaway: 'What Chen Wei owns here is his skill. Nobody can buy their way past it.',
      },
      {
        id: 'chen-wei-2',
        q: 'What does a night here cost you?',
        a: "Fifty, maybe sixty yuan. If I'm winning, one token stretches to twenty minutes, because the winner stays on. You don't book a turn and you don't pay for one. You put your coin on the glass, and the machine is yours until someone takes it from you.",
        takeaway: 'The winner keeps the machine. A coin on the glass is the whole queue.',
      },
      {
        id: 'chen-wei-3',
        q: 'What do you make of games like Honor of Kings?',
        a: "Fast food. You log in, you buy a skin, you climb a ladder that resets. Here, when I win, the next guy has to beat me to move me. Nobody can pay to beat me. That's why this place is still full.",
        takeaway: "A fair fight is something money can't take away, and it keeps people coming back.",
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
        q: 'You spent a hundred yuan on a fifteen yuan toy. Was it worth it?',
        a: "We knew the toy was fifteen yuan online. We spent a hundred anyway. It was those few seconds when the claw lifts it and it wobbles and you can't breathe. We weren't buying the toy. We were buying that wobble.",
        takeaway: 'The almost-win is the product. The toy is the excuse.',
      },
      {
        id: 'xiao-mei-2',
        q: 'How do you pay for the machines?',
        a: "You scan the code on the glass with WeChat. Six yuan, two tries. No coins, no bills, nothing to count. You tap and the claw drops. It doesn't feel like money until you check your balance later.",
        takeaway: 'One-tap paying removes the moment where you might stop.',
      },
      {
        id: 'xiao-mei-3',
        q: 'Why the claw machines and not the fighting games?',
        a: 'The fighting games scare me. Everyone smashes buttons and nobody tells you the rules. The claw machine explains itself in one look. Move, drop, maybe win. Anyone can start right away, so everyone does.',
        takeaway: "A game that explains itself at a glance gets everyone's money.",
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
        q: 'What do you buy when you come here?',
        a: "Twenty yuan gets him two hundred steel marbles for the pusher machines, and that lasts us forty-five minutes. Every marble that drops, he won it himself. He counts them, he carries the tub around, and he won't let me touch them.",
        takeaway: 'The marbles are his. That is what the forty-five minutes is really made of.',
      },
      {
        id: 'zhang-ming-2',
        q: 'Why here and not games on the phone?',
        a: 'At home he asks for the games with the little payments, and those never end. Here I spend sixty-seven yuan and I watch where every coin goes. He runs, he grabs, he saves his paper tickets for weeks to trade for a two-yuan eraser. He treats those tickets like treasure.',
        takeaway: 'He owns the tickets and the marbles. I own the limit. We both leave happy.',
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
        q: 'How much do you spend on your strategy game?',
        a: 'Fifteen to thirty thousand yuan a month. In the big castle fights, the top men in my alliance have spent a hundred thousand. My hands are too slow for the fighting games. Money is what I have. Here, money buys a faster army, more land, and a seat at the table.',
        takeaway: 'The game priced power, and he pays the price without blinking.',
      },
      {
        id: 'mr-zhou-2',
        q: 'What happens when you buy a pack?',
        a: "I buy a six-hundred-forty-eight yuan pack and all two hundred people in my alliance get a gift chest. The free players scout and guard for us. The spenders pay for everyone. It runs like a company, and I'm one of the owners.",
        takeaway: 'One payer keeps two hundred free players in the game.',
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
        q: 'Why does everyone you know play Honor of Kings?',
        a: "Because it lives inside WeChat, and WeChat is where everyone already is. You add somebody, and within a day they ask your rank in Kings. You don't go find this game. It's already in your pocket, sitting next to your friends.",
        takeaway: 'The game moved into the app where the players already were.',
      },
      {
        id: 'alex-2',
        q: 'Do skins actually matter?',
        a: "They sell them as looks. On paper, one adds about ten attack. But the expensive ones feel different. Han Xin's Street Haunter comes out faster, the moves flow better. You're paying for a small edge, everyone knows it, and everyone pretends it's just a look.",
        takeaway: 'The edge is real, small, and sold as a costume.',
      },
      {
        id: 'alex-3',
        q: 'What keeps you playing at night?',
        a: "The matchmaking keeps you winning about half the time. Lose twice and you're annoyed, and you can't sleep on a lost star. So you tell yourself one more. Then it's 2 AM, and you're still chasing the rank you had at dinner.",
        takeaway: 'Win half, lose half: every loss feels one game away from fixed.',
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
        q: 'Why do you spend money on Genshin Impact?',
        a: "Because I love the characters. HoYoverse spends six weeks on one character's music and story, so by the day they arrive I already know them and I already want them. Weak or strong in a fight doesn't matter. They're mine, they're in my party, and they stay.",
        takeaway: 'She pays for characters she loves, and they stay hers.',
      },
      {
        id: 'yuki-2',
        q: 'And Fantasy Westward Journey?',
        a: "That one is a market. I bought gear on NetEase's trading site for eight thousand yuan, and I call it saving. Two years from now I can sell it again. It holds its value better than some things in my closet.",
        takeaway: 'Her gear keeps its value because she can sell it later.',
      },
      {
        id: 'yuki-3',
        q: 'What do arcades get wrong for you?',
        a: 'Nothing stays with you. Your credits end and the machine forgets you existed. I want a world that keeps my story and my things for years. The games I pay for are the ones that remember me.',
        takeaway: 'Games that remember the player are the games she pays.',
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
        q: 'Do the old fighting cabinets still earn?',
        a: "Barely. A good player sits on Street Fighter for an hour on three tokens. We keep them because they make the floor look and sound like a real arcade. They set the mood, and the mood brings people in.",
        takeaway: 'The old machines earn almost nothing. They stay because they set the mood.',
      },
      {
        id: 'manager-liu-2',
        q: 'How does a claw machine decide who wins?',
        a: "I decide. There's a payout setting inside, and the technician picks the number. Say one win in eighteen tries. The claw grabs at full strength, and at the top the strength drops by half, so the toy slips. When the count comes around, the claw holds all the way down.",
        takeaway: 'The win rate is a number the owner chooses.',
      },
      {
        id: 'manager-liu-3',
        q: 'Has scan-to-pay changed the floor?',
        a: 'It saved us money. Less cash, less stealing, fewer staff. But we lost the sound. Fifty brass tokens hitting a metal tray, and every head on the floor turned. That sound was the best advert we ever had, and QR codes killed it.',
        takeaway: 'The tray was the advert. The QR code saved money and silenced it.',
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
        q: 'What is the hardest part of selling a game in China?',
        a: 'The license. Before you sell anything, you need an ISBN from the government, and they check everything. It can take eighteen months. My team is five people with money for twelve. You can run out of road waiting for permission.',
        takeaway: "The license wait can be longer than a small team's money.",
      },
      {
        id: 'dev-zhang-2',
        q: 'So how do you sell your games?',
        a: "Steam. It sells worldwide and asks for no Chinese license. More than seventy-five percent of my players are in China, and the money comes in from outside. My players were already on Steam. I didn't find them. I just went where they were.",
        takeaway: 'His players were already on Steam. He went to them, no license needed.',
      },
      {
        id: 'dev-zhang-3',
        q: 'Where does AI actually help you?',
        a: "Drafts and translation, mostly. It saves us maybe forty percent of the time on that work. It can't tell you if a fight feels fair, and it can't make a character someone loves. And the investors now ask only one thing: how does it keep selling every week.",
        takeaway: 'AI saves time on drafts. Judgement and characters are still on us.',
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
