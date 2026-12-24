import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async() => {
    app.event("member_joined_channel", async ({event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`EHEHEEHHEHEHE <@${event.user}> WEELLCOMMEEE`)
        }
    })

    app.message(/abracadabra/i, async ({ say }) => {
  await say("EEHHHH THOU HATH BEFOUNDED THE secret word... EEEEEE");
});

    app.command("/coinflip", async ({ ack, respond }) => {
  await ack();
  const result = Math.random() < 0.5 ? "Heads" : "Tails";
  await respond(`🪙 ${result}!`);
});

    await app.start(process.env.PORT || 3000);

app.logger.info('Your Slack bot is running!')
})()
