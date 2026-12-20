
const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} = require("discord.js");

require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once("ready", () => {
  console.log(`URX MUSIC is online: ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "panel") {
    const embed = new EmbedBuilder()
      .setTitle("🎵 URX MUSIC PANEL")
      .setDescription("مرحباً بك! لوحة التحكم بالموسيقى.");

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("play")
        .setLabel("Play")
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId("pause")
        .setLabel("Pause")
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId("stop")
        .setLabel("Stop")
        .setStyle(ButtonStyle.Danger)
    );

    await interaction.reply({
      embeds: [embed],
      components: [row]
    });
  }
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isButton()) return;

  await interaction.reply({
    content: "تم استقبال الزر! سنربط تشغيل الموسيقى في الخطوة التالية.",
    ephemeral: true
  });
});

client.login(process.env.DISCORD_TOKEN);

