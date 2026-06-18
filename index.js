// Import the necessary discord.js classes
const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { TOKEN } = require('../config.json');

// Create a new client instance
const client = new Client({
    intents: [
        // Add whatever perms u need dito
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// When bot is online, run this only once
client.once('clientReady', () => {
    console.log(`Ready! Logged in as ${client.user.tag}`);
});

client.login(TOKEN);

// isten for slash commands
client.on('interactionCreate', async (interaction) => {
    const { commandName } = interaction;

    // Handle the /ping command
    if (commandName === 'ping') {
        await interaction.reply('Pong! 🏓');
    }

    // Handle the /userinfo command
    if (commandName === 'userinfo') {
        await interaction.reply(`This command was run by ${interaction.user.username}, who joined this server on ${interaction.member.joinedAt}.`);
    }

    if (commandName === 'question') {
        
        const greenButton = new ButtonBuilder()
            .setCustomId('yes')
            .setLabel('Yes')
            .setStyle(ButtonStyle.Success);

        const redButton = new ButtonBuilder()
            .setCustomId('no')
            .setLabel('No')
            .setStyle(ButtonStyle.Danger);

        const row = new ActionRowBuilder().addComponents(greenButton, redButton);

        const response = await interaction.reply({
            content: 'What is 12 + 18?',
            components: [row],
        });

        //10 second timer to ans question
        const collector = response.createMessageComponentCollector({ time: 10000 });

        collector.on('collect', async (buttonInteraction) => {
            if (buttonInteraction.customId === 'yes') {
                await buttonInteraction.reply({ content: `Its not a yes or no question???` });
            } else if (buttonInteraction.customId === 'no') {
                await buttonInteraction.reply({ content: `${buttonInteraction.user.username} won't ansewer properly!!` });
            }
        });

        //no ans within 10s
        collector.on('end', async () => {
            await interaction.editReply({ content: `nvm dont answer then`, components: [] });
        });
    }
});

// Listen for specific messages
client.on('messageCreate', (message) => {
    if (message.content === 'plead') {

        message.channel.send('bro really said "🥺"');
    }
});