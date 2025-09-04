// Accuracy and performance tracking
class ModelMetrics {
  constructor(accuracy, trainingTimeMs) {
    this.accuracy = accuracy;
    this.trainingTimeMs = trainingTimeMs;
  }
}
module.exports = ModelMetrics;
