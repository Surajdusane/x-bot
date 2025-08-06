import { TwitterApi } from 'twitter-api-v2';

export interface TwitterConfig {
  appKey: string;
  appSecret: string;
  accessToken: string;
  accessSecret: string;
}

class TwitterThreadPoster {
  private client: TwitterApi;

  constructor(config: TwitterConfig) {
    // Make sure to use the correct OAuth 1.0a setup
    this.client = new TwitterApi({
      appKey: config.appKey,
      appSecret: config.appSecret,
      accessToken: config.accessToken,
      accessSecret: config.accessSecret,
    });
  }

  /**
   * Posts an array of tweets as a thread
   * @param tweets Array of tweet texts
   * @returns Promise with thread details
   */
  async postThread(tweets: string[]): Promise<any[]> {
    if (!tweets || tweets.length === 0) {
      throw new Error('Tweets array cannot be empty');
    }

    // Test authentication first
    try {
      await this.client.v2.me();
      console.log('Authentication successful!');
    } catch (error) {
      console.error('Authentication failed:', error);
      throw new Error('Please check your Twitter API credentials and app permissions');
    }

    const results: any[] = [];
    let replyToId: string | undefined;

    try {
      for (let i = 0; i < tweets.length; i++) {
        let tweetText = tweets[i];
        
        // Add thread numbering if more than one tweet
        if (tweets.length > 1) {
          tweetText = `${tweetText}`;
        }

        // Ensure tweet doesn't exceed 280 characters
        if (tweetText.length > 280) {
          console.warn(`Tweet ${i + 1} is too long (${tweetText.length} chars). Truncating...`);
          tweetText = tweetText.substring(0, 277) + '...';
        }

        // Post the tweet
        const tweetOptions: any = { text: tweetText };
        if (replyToId) {
          tweetOptions.reply = { in_reply_to_tweet_id: replyToId };
        }

        const response = await this.client.v2.tweet(tweetOptions);
        results.push(response);
        
        // Set reply ID for next tweet in thread
        replyToId = response.data.id;
        
        console.log(`Posted tweet ${i + 1}/${tweets.length}: ${response.data.id}`);
        
        // Add delay between tweets to avoid rate limiting
        if (i < tweets.length - 1) {
          await this.delay(1000); // 1 second delay
        }
      }

      return results;
    } catch (error) {
      console.error('Error posting thread:', error);
      throw error;
    }
  }

  /**
   * Utility function to add delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Simple function wrapper for easy use
export async function postTwitterThread(
  tweets: string[], 
  config: TwitterConfig
): Promise<any[]> {
  const poster = new TwitterThreadPoster(config);
  return await poster.postThread(tweets);
}

// Alternative OAuth 2.0 setup (recommended)
export async function postTwitterThreadOAuth2(
  tweets: string[], 
  bearerToken: string
): Promise<any[]> {
  const client = new TwitterApi(bearerToken);
  
  // Test authentication
  try {
    await client.v2.me();
    console.log('OAuth 2.0 Authentication successful!');
  } catch (error) {
    throw new Error('OAuth 2.0 authentication failed. Check your Bearer Token.');
  }

  const results: any[] = [];
  let replyToId: string | undefined;

  for (let i = 0; i < tweets.length; i++) {
    let tweetText = `${tweets[i]}`;
    
    if (tweetText.length > 280) {
      tweetText = tweetText.substring(0, 277) + '...';
    }

    const tweetOptions: any = { text: tweetText };
    if (replyToId) {
      tweetOptions.reply = { in_reply_to_tweet_id: replyToId };
    }

    const response = await client.v2.tweet(tweetOptions);
    results.push(response);
    replyToId = response.data.id;
    
    console.log(`Posted tweet ${i + 1}/${tweets.length}`);
    
    if (i < tweets.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  return results;
}

import dotenv from 'dotenv';
dotenv.config();

// Usage example
export async function exampleUsage() {
  const config: TwitterConfig = {
    appKey: process.env.appKey!,
    appSecret: process.env.appSecret!,
    accessToken: process.env.accessToken!,
    accessSecret: process.env.accessSecret!,
  };

  const tweets = [
    'My boyfriend of 4 years cheated on me. Again. And honestly the way I found out tonight is just… a whole new level of wild.',
    "It started last night. We had a huge fight about his drinking and I guess I 'broke his heart'. He stormed out of my place at 3am. Then went completely silent all day today.",
    "By 9pm I was actually worried. I called, I texted, nothing. So I message his sister to see if he's at his parents' house. Plot twist: they all thought he was with ME.",
    'Turns out he left their house at 6am. His sister, trying to figure out where he was, went on his iPad… and found the messages.',       
    "He met up with a woman from a bar. At a hotel. He's literally been with her all day while I was worried something bad had happened to him.",
    "AND GET THIS. As I'm standing outside his house seeing his car is gone, he finally texts me back: 'sorry I was sleeping'. The audacity.",
    "I texted him 'I know what you did. We're over.' and blocked him. He read it. No reply. Just… nothing.",
    'Yesterday he told me I was the love of his life. Today I feel so stupid. How do people get so cruel?'
  ]

   try {
    const results = await postTwitterThread(tweets, config);
    console.log('Thread posted successfully!', results);
  } catch (error) {
    console.error('Failed to post thread:', error);
  }
}
