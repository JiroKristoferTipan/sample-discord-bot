//wag mo nlang pansinin to sample code langss




/*
-----------------------------------------STARTING YUNG BOT------------------------------------------
const { Client, GatewayIntentBits } = require('discord.js');
const { TOKEN } = require('../config.json');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
    ]
});

client.once('clientReady', () => {
    console.log(`Ready! Logged in as ${client.user.tag}`);
});
*/



/*
-----------------------------------------LISTEN FOR MESSAGES------------------------------------------
client.on('messageCreate', (message) => {
    if (message.content === 'hi') {
        message.reply('Hello!');
    }
});
*/

/*
-----------------------------------------REGISTERING SLASH COMMANDS------------------------------------------
const { REST, Routes, SlashCommandBuilder } = require('discord.js');
const { TOKEN, CLIENT_ID, GUILD_ID } = require('../config.json');

const commands = [
    new SlashCommandBuilder()
        .setName('name')
        .setDescription('desc'),
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        console.log(`Started refreshing ${commands.length} application (/) commands.`);

        const data = await rest.put(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
            { body: commands },
        );

        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        console.error(error);
    }
})();
*/


/*
-----------------------------------------MAKING SLASH COMMANDS------------------------------------------
client.on('interactionCreate', async (interaction) => {
    const { commandName } = interaction;

    if (commandName === 'hi') {
        await interaction.reply('Hello!');
    }
});
*/

/*
if (commandName === 'question') {
        
        const greenButton = new ButtonBuilder()
            .setCustomId('approve_button')
            .setLabel('Yes')
            .setStyle(ButtonStyle.Success);

        const redButton = new ButtonBuilder()
            .setCustomId('deny_button')
            .setLabel('No')
            .setStyle(ButtonStyle.Danger);

        const row = new ActionRowBuilder().addComponents(greenButton, redButton);

        const response = await interaction.reply({
            content: 'what is 12 + 18?',
            components: [row],
        });

        const collector = response.createMessageComponentCollector({ time: 10000 });

        collector.on('collect', async (buttonInteraction) => {
            if (buttonInteraction.customId === 'approve_button') {
                await buttonInteraction.reply({ content: `I'm not asking a yes or no question????` });
            } else if (buttonInteraction.customId === 'deny_button') {
                await buttonInteraction.reply({ content: `${buttonInteraction.user.username} won't answer properly!` });
            }
        });

        collector.on('end', async () => {
            await interaction.editReply({ content: `nvm dont answer then`, components: [] });
        });
    }
*/