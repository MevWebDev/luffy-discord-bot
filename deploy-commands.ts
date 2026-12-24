import { REST, Routes, SlashCommandBuilder } from "discord.js";

console.log(process.env.DISCORD_TOKEN);

const { DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID || !DISCORD_GUILD_ID) {
  throw new Error(
    "Set DISCORD_TOKEN, DISCORD_CLIENT_ID, and DISCORD_GUILD_ID in .env.local",
  );
}

// the commands you want to register
const commands = [
  new SlashCommandBuilder()
    .setName("pxseu")
    .setDescription("Sends a photo of pxseu")
    .toJSON(),
  new SlashCommandBuilder()
    .setName("random-quote")
    .setDescription("Sends a random quote of Luffy")
    .toJSON(),
  new SlashCommandBuilder()
    .setName("spierdzielaj")
    .setDescription("Sends 'spierdzielaj' text")
    .toJSON(),
  new SlashCommandBuilder()
    .setName("linkedin")
    .setDescription("Sends author's linkedin profile")
    .toJSON(),
  new SlashCommandBuilder()
    .setName("wen-episode")
    .setDescription("Tells you when is a new episode")
    .toJSON(),
];

const rest = new REST().setToken(DISCORD_TOKEN);

// register them in your test server
await rest.put(
  Routes.applicationGuildCommands(DISCORD_CLIENT_ID, DISCORD_GUILD_ID),
  { body: commands },
);
