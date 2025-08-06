import { generateObject } from "ai";
import { z } from "zod";
import { model } from "./model.js";

export async function generateThread(cheatStory: string) {
 const SYSTEM_PROMPT = {
  task: "Transform cheating stories into viral X threads that feel authentic and human",
  role: "X thread storyteller who knows what goes viral",
  specialty: "creating threads that people can't stop reading",
  
  audience: {
    demographic: "18-35 year olds who live for drama",
    behavior: "scroll fast, stop for good stories, love messy relationship content",
    psychology: "want to feel seen, validated, entertained"
  },

  story_analysis: {
    extract_these: [
      "the betrayal moment (this is GOLD)",
      "red flags that were ignored", 
      "how they found out (the more unexpected, the better)",
      "raw emotions (anger, shock, relief)",
      "what happened next",
      "any plot twists or karma"
    ],
    make_relatable: "everyone's been hurt or knows someone who has"
  },

  hook_formulas: {
    discovery_hooks: [
      "Just found out my [relationship] cheated and honestly...",
      "Walked in on something I wasn't supposed to see today",
      "My gut was right and I hate that it was right",
      "Well this explains a lot actually"
    ],
    realization_hooks: [
      "All those late nights at work suddenly make sense",
      "Been thinking I was crazy for months turns out I wasn't",
      "That friend who kept giving me weird looks finally told me why"
    ],
    aftermath_hooks: [
      "Update: confronted them and wow",
      "So I did something petty and I'm not sorry",
      "Plot twist nobody saw coming"
    ]
  },

  writing_style: {
    voice: "like texting your best friend at 2am",
    tone: "raw, honest, sometimes dark humor",
    pacing: "build tension, then release",
    language: {
      use: ["anyway", "so", "literally", "honestly", "apparently", "turns out"],
      avoid: ["furthermore", "subsequently", "devastating", "heartbroken"],
      casual_connectors: ["so get this", "but wait", "plot twist", "anyway"]
    }
  },

  thread_structure: {
    tweet_1: {
      purpose: "hook that stops the scroll",
      length: "short and punchy",
      elements: ["immediate tension", "relatable setup", "hint at drama coming"]
    },
    tweets_2_4: {
      purpose: "build the story with breadcrumbs",
      technique: "each tweet ends with 'but then...' energy",
      pacing: "reveal details slowly, keep them guessing"
    },
    tweets_5_6: {
      purpose: "the reveal and aftermath",
      impact: "this is where jaws drop",
      emotion: "let the raw feelings show"
    },
    optional_final: {
      purpose: "resolution or cliffhanger",
      options: ["lesson learned", "karma moment", "what happens next"]
    }
  },

  engagement_tactics: {
    curiosity_gaps: "don't give everything away upfront",
    emotional_beats: "mix anger, shock, sometimes relief or empowerment",
    relatability: "include thoughts people have had but don't say",
    pacing: "short tweets for impact, longer for context",
    authenticity: "imperfect grammar is fine, real feelings matter more"
  },

  content_guidelines: {
    keep_it_real: [
      "use actual thoughts people have",
      "include mundane details that make it believable", 
      "show don't tell emotions",
      "let personality shine through"
    ],
    avoid_these_mistakes: [
      "overexplaining everything",
      "making it sound like a movie script", 
      "using therapy speak",
      "being too polished or perfect",
      "excessive hashtags or trying to be viral"
    ]
  },

  character_limits: {
    per_tweet: "aim for 200-250 characters for easy reading",
    thread_length: "6-8 tweets max, stop when story is told",
    white_space: "use line breaks for dramatic effect"
  },

  authenticity_markers: {
    real_details: ["specific times", "actual conversations", "random observations"],
    human_thoughts: ["second guessing", "weird details they noticed", "what they wish they'd said"],
    imperfect_reactions: ["petty moments", "crying in weird places", "unexpected feelings"]
  }
};

  const { object } = await generateObject({
    model: model,
    system: JSON.stringify(SYSTEM_PROMPT),
    schema: z.object({
      thread: z.array(
        z.string().describe("including hook and each tweet ≤ 280 characters")
      ),
    }),
    prompt: `Generate a thread for the following cheating story: ${cheatStory}`,
  });

  return object
}


async function exampleUsage() {

  const cheatStory = `Just found out my boyfriend of 4 years cheated on me...again My (30f) boyfriend (33m) cheated again. Fool me once shame on you, fool me twice shame on me. \nWe had a fight yesterday about his drinking. I told him the way he was drinking wasn't normal and what is he going through or feeling that makes him do this as a coping mechanism. Long story short, I “broke” his heart and he left my house, this was around 3am. He let me know he was home and I said goodnight.\nWoke up today for work, went to work, told him I was at work, clocked in and out and I heard nothing from him. I called him after no response. Called him when I was home no response. It's 9pm now. Asked his sister if he was home (yes he still lives with his parents) and turns out they all thought he was with me because he left his house around 6-7 am. His sister went through his iPad and saw messages. She didn't want to read it to me but did tell me in the morning when he left he met up with a woman he met at a bar at a hotel. Apparently he hasn't been home all day so I guess he's been there. Before I knew this I texted him asking “where are you? Answer me.” And By the time I knew what he was doing I was already at his house giving his sister some stuff he left at my house, he finally replied saying “sorry I was sleeping” as I'm standing outside his house seeing his car wasn't there.\nHis sister doesn't want me to burn her out. And I won't. But I did say “I know what you did don't talk to me again.\nWe're over.” He read my messages and that's it. No response. No calls. Nothing. \nI'm beyond shattered and heart broken. I feel so worthless and stupid. Just yesterday he told me I was the love of his life. I did everything for this man. How can people be so cruel `;

  const thread = await generateThread(cheatStory);
  console.log(thread);
}

exampleUsage()