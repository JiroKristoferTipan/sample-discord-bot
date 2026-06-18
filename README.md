```
Good morning! This bot uses discord.js to create some functions. Currently ang meron ay listen for specific messages, slash commands and get user input from buttons. Refer to the links below on where to find all the documentation you need.
```

References:
- https://discord.com/developers/applications (creating the bot and invite link)
- https://discord.js.org (thing I used to make it)
- https://discordjs.guide/legacy (discord.js' own guide)
- https://discord.js.org/docs/packages/discord.js/14.26.4 (all the documentation and references you need)

Starting off:
- get a copy of the code with `git clone https://github.com/JiroKristoferTipan/sample-discord-bot.git`
- run `npm install` so you have the repositories
- create a config.json file containing the bot's token and client ID and your server's ID

How to run:
- register slash commands via `node deploy-commands.js` (you only need to do this if you want to add new commands/edited existing commands)
- run `node index.js`