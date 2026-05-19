const { findErrorExplanation } = require('../services/errorService');

const explainError = (req, res, next) => {
  try {
    // req.body contiene los datos enviados por el cliente en formato JSON.
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        message: 'Please send an error message in the request body.'
      });
    }

    const explanation = findErrorExplanation(message);

    if (!explanation) {
      return res.status(404).json({
        message: 'Sorry, I do not have an explanation for that error yet.'
      });
    }

    return res.status(200).json({
      message: 'Error explanation found.',
      data: explanation
    });
  } catch (error) {
    // next(error) envia el error al middleware central de errores.
    return next(error);
  }
};

module.exports = {
  explainError
};
