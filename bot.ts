import {
  Client,
  Events,
  GatewayIntentBits,
  AttachmentBuilder,
} from "discord.js";
import fetchQuery, { handleData } from "./query";

import { randomQuote } from "./quotes-list";

const { DISCORD_TOKEN } = process.env;
if (!DISCORD_TOKEN) {
  throw new Error("Set DISCORD_TOKEN in .env.local");
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const file1 = new AttachmentBuilder("./images/kuba.jpg");
const file2 = new AttachmentBuilder("./images/azuka.JPG");

// runs once, right after the bot connects
client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

// runs every time someone uses a slash command
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "pxseu") {
    await interaction.reply({ files: [file1] });
  }
  if (interaction.commandName === "random-quote") {
    const quote = randomQuote();
    await interaction.reply(`${quote?.text} - ${quote?.episode}`);
  }
  if (interaction.commandName === "spierdzielaj") {
    await interaction.reply({ files: [file2] });
  }
  if (interaction.commandName === "linkedin") {
    await interaction.reply("https://www.linkedin.com/in/szymon-grysiewicz/");
  }
  if (interaction.commandName === "wen-episode") {
    const data = await fetchQuery();
    const props = handleData(data);
    await interaction.reply(
      `Episode ${props.episode} airs in ${props.days} days, ${props.finalHours} hours, ${props.finalMinutes} minutes.`,
    );
  }
});

client.login(DISCORD_TOKEN);
