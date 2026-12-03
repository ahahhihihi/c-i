/**
 * The people I met, and what they said.
 * Each answer keeps a stable id so scene quote lookups do not break.
 */

export interface Answer {
  /** Stable id, e.g. 'chen-wei-2'. */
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
        a: 'The cabinets are old. The buttons are Sanwa, and they respond the moment I touch them. When I land a combo, it came from my hands. A phone does not feel like that. I cannot pay someone to be better than me.',
        takeaway: 'Visible skill gives everyone someone to watch and challenge.',
      },
      {
        id: 'chen-wei-2',
        q: 'What does a night here cost you?',
        a: 'About ¥50 to ¥60. If I keep winning, one token can last 20 minutes, because the winner stays on the machine. You do not book a turn. You put a coin on the glass. That means you are next. The machine is yours until someone beats you.',
        takeaway: 'Winner-stays makes skill public. It also lets one token last 20 minutes.',
      },
      {
        id: 'chen-wei-3',
        q: 'What do you think of Honor of Kings?',
        a: 'It is quick. You log in, you can buy a skin, and the rank resets. Here, the next person has to beat me to take the machine. They cannot pay to beat me. That is why people still come.',
        takeaway: 'He wants progress that comes from skill and is clear for everyone to see.',
      },
    ],
  },
  {
    id: 'xiao-mei',
    name: 'Xiao Mei',
    role: 'Plays the claw machines at Fengyun Zaiqi',
    questions: [
      {
        id: 'xiao-mei-1',
        q: 'You spent ¥100 on a ¥15 toy. Was it worth it?',
        a: 'We knew the toy was ¥15 online. We still spent ¥100. For a few seconds the claw lifts it, and it might fall. You watch it and you really want it to stay. That is the part we paid for.',
        takeaway: 'Repeated chances turn a ¥15 toy into ¥100 of spending.',
      },
      {
        id: 'xiao-mei-2',
        q: 'How do you pay for the machines?',
        a: 'There is a QR code on the glass. I scan it with WeChat. It is ¥6 for two tries. I tap, and the claw moves. I only see how much I spent when I check my balance later.',
        takeaway: 'She pays by scanning a code with WeChat Pay, the wallet inside the same app people use to message friends. One tap can repeat until ¥6 becomes ¥100.',
      },
      {
        id: 'xiao-mei-3',
        q: 'Why the claw machines and not the fighting games?',
        a: 'The fighting games are hard to start. People hit buttons fast, and nobody tells you the rules. The claw machine is easy to understand. You move it, you drop it, and maybe you win. So I play that one.',
        takeaway: 'A game people understand in one look gets more people to start.',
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
        a: '¥20 gets him 200 steel marbles for the pusher machines. That lasts about 45 minutes. He wins some of the marbles himself. He counts them, he carries the tub, and he does not want me to touch them.',
        takeaway: 'The marbles stay his, so the next visit starts with something he already values.',
      },
      {
        id: 'zhang-ming-2',
        q: 'Why here and not games on the phone?',
        a: 'At home he asks for the games with the small payments. Those never stop. Here I spend ¥67 and I can see where it goes. He runs around, and he saves paper tickets for weeks to trade for a ¥2 eraser. He treats those tickets like they matter.',
        takeaway: 'A clear spending limit gives the parent confidence. Saved tickets give the child a reason to return.',
      },
    ],
  },
  {
    id: 'mr-zhou',
    name: 'Mr. Zhou',
    role: 'Spends ¥15,000 to ¥30,000 a month on a strategy game',
    questions: [
      {
        id: 'mr-zhou-1',
        q: 'How much do you spend on your strategy game?',
        a: '¥15,000 to ¥30,000 a month. In the big castle fights, the top people in my alliance have spent ¥100,000. I am too slow for the fighting games. I have money. In this game, money gets you a faster army and more land.',
        takeaway: 'He is not the fastest player, so he spends on a faster army, more land, and a larger place in his group.',
      },
      {
        id: 'mr-zhou-2',
        q: 'What happens when you buy a pack?',
        a: 'I buy a ¥648 pack, and all 200 people in my alliance get a gift chest. The free players scout and guard. The people who spend money pay for the group. I am one of the people who pay.',
        takeaway: 'His ¥648 pack sends a gift to all 200 people in the alliance. The players who do not pay still scout and guard.',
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
        a: 'It is on WeChat. Everyone I know already uses WeChat. When I add a new friend, they ask my rank in Honor of Kings the same day. I did not go looking for the game. My friends were already playing it.',
        takeaway: 'He did not go looking for the game. His friends were already in WeChat, the app they use for chat, paying, and daily tasks, and his rank gave them one number to talk about.',
      },
      {
        id: 'alex-2',
        q: 'Do skins actually matter?',
        a: 'The shop says they are just looks. One of them adds about 10 attack. The expensive ones feel faster. Han Xin Street Haunter comes out faster, and the moves flow better. You pay for a small advantage. People know that. They still call it a look.',
        takeaway: 'The skin shows status and also gives a small paid advantage.',
      },
      {
        id: 'alex-3',
        q: 'What keeps you playing at night?',
        a: 'The matchmaking keeps you winning about half the time. If I lose twice, I get annoyed. I do not want to stop on a lost star. So I play one more. Then it is 2 AM, and I am still trying to get the rank I had at dinner.',
        takeaway: 'A visible lost star turns one loss into a reason to play again.',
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
        a: 'I like the characters. The company spends 6 weeks on the music and the story for one character. By the day they come out, I already know them and I want them. I do not mind if they are weak in a fight. They stay in my party.',
        takeaway: 'She pays because the character stays in her party, even when the character is weak in a fight.',
      },
      {
        id: 'yuki-2',
        q: 'And Fantasy Westward Journey?',
        a: 'That one has a market. I bought gear on the trading site for ¥8,000. I call it saving. In two years I can sell it again. It keeps its value.',
        takeaway: 'She can use the gear and sell it later, so the purchase still feels like hers.',
      },
      {
        id: 'yuki-3',
        q: 'What do arcades get wrong for you?',
        a: 'When your credits run out, the machine forgets you. I want a game that keeps my story and my things for years. Those are the games I pay for.',
        takeaway: 'She wants the game to remember her story and her things. An arcade machine forgets her when the credits run out.',
      },
    ],
  },
  {
    id: 'manager-liu',
    name: 'Manager Liu',
    role: 'Looks after the machines',
    questions: [
      {
        id: 'manager-liu-1',
        q: 'Do the old fighting cabinets still make money?',
        a: 'Not much. A good player can sit on Street Fighter for an hour on three tokens. We still keep them. They make the room look and sound busy. People like that, so they come in.',
        takeaway: 'Skilled players make the room worth visiting, even when their cabinet earns little.',
      },
      {
        id: 'manager-liu-2',
        q: 'How does a claw machine decide who wins?',
        a: 'I decide. There is a setting inside the machine, and the technician picks the number. Say one win in 18 tries. Most of the time the claw grabs, then gets weaker at the top, and the toy falls. When the count hits, the claw holds all the way down.',
        takeaway: 'The owner controls the win rate. More chances create more payments.',
      },
      {
        id: 'manager-liu-3',
        q: 'Has scan-to-pay changed the floor?',
        a: 'It saved us money. Less cash, less stealing, and fewer staff. We also lost a sound. Fifty brass tokens used to hit a metal tray, and people turned to look. That sound brought people over to the machines. The QR code took the sound away.',
        takeaway: 'QR payment cuts costs. The old token sound used to advertise the room.',
      },
    ],
  },
  {
    id: 'dev-zhang',
    name: 'Developer Zhang',
    role: 'Makes small games',
    questions: [
      {
        id: 'dev-zhang-3',
        q: 'How does a small team decide which game to grow?',
        a: 'We make a few small games inside WeChat. People in China already live in that app. They message friends, pay for dinner by scanning a code, and open little tools for food or train tickets without installing them. Our games open the same way, so a player can try one without downloading a separate app. A lot of teams in other places still need that download and install before anyone can play. We keep the account, the progress, the friends, and the payments in the same place, and we watch who opens a game, who shares it, who comes back, and who pays. If people keep choosing one idea, we build that idea out. If they do not, we leave it small.',
        takeaway: 'A small team learns faster when players can try a game before they download it.',
      },
      {
        id: 'dev-zhang-1',
        q: 'What is the hardest part of selling a game in China?',
        a: 'The license. Before you sell anything, you need an ISBN from the government, and they check the whole game. It can take 18 months. My team is 5 people, and we have money for 12 months. We can run out of money while we wait.',
        takeaway: 'A small team needs a simple way to see if people want the game before it pays for a local release.',
      },
      {
        id: 'dev-zhang-2',
        q: 'So how do you sell your games?',
        a: 'On Steam. Steam sells worldwide, and it does not ask for a Chinese license. More than 75 percent of my players are in China. The money comes in from outside China. My players were already on Steam. I put the game where they already buy games.',
        takeaway: 'Steam gives his PC game another way to test demand before a local release.',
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
