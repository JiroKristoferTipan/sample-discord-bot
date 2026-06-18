const { REST, Routes, SlashCommandBuilder } = require('discord.js');
const { TOKEN, CLIENT_ID, GUILD_ID } = require('../config.json');

// Define your slash commands here
const commands = [
    new SlashCommandBuilder()
        .setName('ping')
        .setDescription('reply with pong!'),
    new SlashCommandBuilder()
        .setName('userinfo')
        .setDescription('Provides information about the user.'),
    new SlashCommandBuilder()
        .setName('choose')
        .setDescription('Sends a message with interactive buttons!'),
].map(command => command.toJSON());

// Construct and prepare an instance of the REST module
const rest = new REST({ version: '10' }).setToken(TOKEN);

// Deploy your commands
(async () => {
    try {
        console.log(`Started refreshing ${commands.length} application (/) commands.`);

        // This registers the commands in your server only (use applicationCommands if u want globally but this updates slower)
        const data = await rest.put(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
            { body: commands },
        );

        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        console.error(error);
    }
})();