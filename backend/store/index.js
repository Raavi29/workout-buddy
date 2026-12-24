// Pick the data store at startup.  STORE=memory → in-memory (tests / no DB).
// Anything else → MongoDB via Mongoose (the real app).
module.exports =
  process.env.STORE === 'memory'
    ? require('./memoryStore')
    : require('./mongoStore');
