import {
  Client,
  Events,
  GatewayIntentBits,
  AttachmentBuilder,
} from "discord.js";

import { randomQuote } from "./quotes-list";

const { DISCORD_TOKEN } = process.env;
if (!DISCORD_TOKEN) {
  throw new Error("Set DISCORD_TOKEN in .env.local");
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const file = new AttachmentBuilder("./images/kuba.jpg");

// runs once, right after the bot connects
client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

// runs every time someone uses a slash command
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "pxseu") {
    await interaction.reply({ files: [file] });
  }
  if (interaction.commandName === "random-quote") {
    const quote = randomQuote();
    await interaction.reply(`${quote?.text} - ${quote?.episode}`);
  }
});

client.login(DISCORD_TOKEN);
