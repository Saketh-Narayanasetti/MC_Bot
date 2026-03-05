const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'threenightsatdiddiys.aternos.me',
  port: 25565,
  username: 'MiningBot'
})

bot.on('spawn', () => {
  console.log("Bot joined the server")
})

bot.on('chat', (username, message) => {
  if (username === bot.username) return

  if (message === 'mine') {
    bot.chat("Starting mining soon!")
  }
})
