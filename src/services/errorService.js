const commonErrors = require('../data/commonErrors');

const findErrorExplanation = (message) => {
  const normalizedMessage = message.toLowerCase();

  // Buscamos si el mensaje enviado contiene alguna keyword conocida.
  return commonErrors.find((error) =>
    normalizedMessage.includes(error.keyword.toLowerCase())
  );
};

module.exports = {
  findErrorExplanation
};
