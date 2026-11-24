# Making the audio guide in NotebookLM

This takes about 20 minutes, most of it waiting for NotebookLM to generate.

## Set up (once)

1. Go to https://notebooklm.google.com and click **Create new** (a new notebook).
2. Click **Add source**, choose **Upload**, and pick `audio/notebooklm/source.md` from this project.
   The file is made from the museum's own text, so the guide says the same things the walls do. If you change the text later, run `node tools/export-notebooklm.mjs` to remake it.
3. Optional: also upload your full research paper as a second source, if you want the hosts to have more detail. They may then mention things the museum doesn't show.

## Make each file

In the **Studio** panel, click the pencil or **Customize** button on **Audio Overview**. Set:

- **Format:** *Brief* for the five short ones, or *Deep Dive* if you make one long `guide.mp3`
- **Language:** English
- **Length:** *Shorter* (if your format offers it)

Paste the text for that file into the box ("What should the AI hosts focus on?"), click **Generate**, wait, then use **⋮ → Download**. Rename the download as shown and put it in the `audio/` folder.

Every prompt starts with the same style rules, so the guide sounds like the rest of the museum.

---

### `guide-intro.mp3`

```
This is a short audio guide for the entrance of a small museum about games in China. Speak to a visitor who is standing at the entrance. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Cover only this: the researcher visited three arcades, two in Shanghai and one in Nanjing, and talked to players, a parent, arcade staff and a game maker. The museum has three wings called SKILL, TIME and SPEED, and a backstage called RULES. Each wing pairs a real arcade with a kind of phone game. Tell the visitor to walk to the right, press E at anything that glows, play the three games, and get a receipt at the exit. Keep it under 2 minutes.
```

### `guide-skill.mp3`

```
This is a short audio guide for one wing of a small museum about games in China. Speak to a visitor who is standing in this wing. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Talk only about WING A: SKILL. Explain Street Jiliehuo, the fighting game arcade in Shanghai, where money buys a turn and the winner keeps playing. Use what Chen Wei said. Then compare it with Honor of Kings, using what Alex said: rank matters with friends on WeChat, some skins make you a little faster, and winning half the time keeps people playing late. Mention that the Battle Arena game in this wing lets you buy a skin that really is faster. Keep it under 2 minutes.
```

### `guide-time.mp3`

```
This is a short audio guide for one wing of a small museum about games in China. Speak to a visitor who is standing in this wing. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Talk only about WING B: TIME. Explain Castle in the Sky, the family arcade in Nanjing, and how 20 yuan of marbles keeps a child busy for 45 minutes. Use what Zhang Ming said. Compare this with how long one yuan lasts at a claw machine. Then talk about phone RPGs, using what Yuki said: she pays because she loves a character's story, some game items can be sold again later, and these games keep your progress for years, while an arcade starts over. Mention that the Lost Realm game in this wing saves your story pages. Keep it under 2 minutes.
```

### `guide-speed.mp3`

```
This is a short audio guide for one wing of a small museum about games in China. Speak to a visitor who is standing in this wing. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Talk only about WING C: SPEED. Explain Fengyun Zaiqi, the arcade in a Shanghai metro station, full of claw machines with QR codes. Use what Xiao Mei said: she spent 100 yuan trying to win a 15 yuan toy, she cared about the moment the toy almost falls, and scanning to pay doesn't feel like spending. Then talk about strategy games, using what Mr. Zhou said: he spends 15,000 to 30,000 yuan a month, money makes your army faster, and one 648 yuan pack gives gifts to 200 people. Mention the claw machine and the Frontier game in this wing. Keep it under 2 minutes.
```

### `guide-backstage.mp3`

```
This is a short audio guide for one part of a small museum about games in China. Speak to a visitor who is standing there. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Talk only about BACKSTAGE: RULES. Use what Manager Liu said: claw machines are set to let you win about one time in 18, old fighting machines earn little, and paying by QR code took away the sound of tokens. Then use what Developer Zhang said: small game makers in China need a license that can take 18 months, many sell on Steam instead, and AI saves time but investors want games that sell things every week. Keep it under 2 minutes.
```

### `guide-outro.mp3`

```
This is a short audio guide for the exit of a small museum about games in China. Speak to a visitor who has just walked through it. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Sum up the four findings from the "What I found" section: SKILL, TIME, SPEED and RULES, one or two sentences each. Then invite the visitor to print their receipt, which compares the pretend money they spent in the games with what the real players spend. Keep it under 90 seconds.
```

### One long file instead: `guide.mp3`

Use **Deep Dive**, with the *Default* length:

```
This is an audio guide for a small museum about games in China. Use very simple English, short sentences and everyday words. Many listeners are not native English speakers and do not play games. Sound relaxed and friendly, like two friends. Do not use phrases like "it's not X, it's Y", "here's the thing", "let that sink in", or "deep dive". Do not invent any facts or numbers that are not in the source.

Walk through the museum in order: the entrance, then WING A: SKILL, WING B: TIME, WING C: SPEED, BACKSTAGE: RULES, and the "What I found" section. Use the people's own words from the interviews. End by telling the listener to play the games and print their receipt at the exit.
```

## Tips

- If a guide comes out too long or wanders off topic, click **Generate** again. Each try is different.
- Listen before you use a file. NotebookLM can get small facts wrong. The facts in the source are the ones to trust.
- You can also use the hosts for the presentation itself. A Deep Dive with your full paper as the source makes a good 10 minute podcast to share afterwards.
