// Generates multi-horizon forecasts
class PredictionGenerator {
  static generate(model, horizons) {
    const predictions = {};
    const confidenceIntervals = {};
    horizons.forEach(horizon => {
      const [pred, lower, upper] = model.predict(horizon);
      predictions[horizon] = pred;
      confidenceIntervals[horizon] = [lower, upper];
    });
    return { predictions, confidenceIntervals };
  }
}
module.exports = PredictionGenerator;
