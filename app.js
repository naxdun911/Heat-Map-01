// Demo: Predictive Analysis ARIMA Engine Usage
const ARIMAEngine = require('./predictive-analytics-service/core/services/ARIMAEngine');
const PredictionRequest = require('./predictive-analytics-service/core/models/PredictionRequest');
const MockDataGenerator = require('./predictive-analytics-service/interfaces/mocks/MockDataGenerator');

// Generate synthetic data for zone A
const timeSeriesData = MockDataGenerator.generate('zoneA', 120);
console.log('Synthetic Data (last 10 values):', timeSeriesData.values.slice(-10));
console.log('Synthetic Data (timestamps, last 10):', timeSeriesData.timestamps.slice(-10));
const predictionRequest = new PredictionRequest('zoneA', [2, 5, 15, 30, 60, 120]);

const engine = new ARIMAEngine();
const result = engine.predict(timeSeriesData, predictionRequest);

console.log('Predictions:', result.predictions);
console.log('Confidence Intervals:', result.confidenceIntervals);
console.log('Metrics:', result.metrics);
