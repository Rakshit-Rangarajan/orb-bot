window.OrbConfig = {
  botName: 'Northstar Books',
  greeting: 'Hi! Ask about opening hours or collecting an order.',
  primaryColor: '#7c3aed',
  position: 'bottom-right',
  reply(message) {
    if (/\b(hours|open|close)\b/i.test(message)) {
      return '**Opening hours**\n\nTuesday to Saturday, 10:00–18:00.'
    }
    if (/\b(collection|collect|pickup)\b/i.test(message)) {
      return '**Free bookshop collection**\n\nBring your order number to the front desk.'
    }
    return 'Try asking about **opening hours** or **order collection**.'
  },
}

for (const question of document.querySelectorAll('.questions button')) {
  question.addEventListener('click', () => {
    window.OrbWidget.open()
    window.OrbWidget.sendMessage(question.textContent)
  })
}
