// Output prediction format
class ForecastResult {
  constructor(zoneId, predictions, confidenceIntervals, metrics) {
    this.zoneId = zoneId;
    this.predictions = predictions; // { horizon: value }
    this.confidenceIntervals = confidenceIntervals; // { horizon: [low, high] }
    this.metrics = metrics; // ModelMetrics instance
  }
}
module.exports = ForecastResult;
