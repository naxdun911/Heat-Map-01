// Fits ARIMA models for zones
const ARIMA = require('arima');
class ModelTrainer {
  static train(data) {
    // Use ARIMA package to fit model
    const arima = new ARIMA({ p: 2, d: 1, q: 2, verbose: false }).train(data.values);
    return arima;
  }
}
module.exports = ModelTrainer;
