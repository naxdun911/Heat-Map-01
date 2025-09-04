// Generates multi-horizon forecasts
class PredictionGenerator {
  static generate(model, horizons) {
    const predictions = {};
    const confidenceIntervals = {};
    horizons.forEach(horizon => {
      const [pred, lower, upper] = model.predict(horizon);
      // Round predictions to nearest integer
      if (Array.isArray(pred)) {
        predictions[horizon] = pred.map(v => Math.round(v));
      } else {
        predictions[horizon] = Math.round(pred);
      }
      confidenceIntervals[horizon] = [lower, upper];
    });
    return { predictions, confidenceIntervals };
  }
}
module.exports = PredictionGenerator;
