// // Demo: Predictive Analysis ARIMA Engine Usage

// // Generate synthetic data for zone A
// const timeSeriesData = MockDataGenerator.generate('zoneA', 120);
// console.log('Synthetic Data (last 10 values):', timeSeriesData.values.slice(-10));
// console.log('Synthetic Data (timestamps, last 10):', timeSeriesData.timestamps.slice(-10));
// const predictionRequest = new PredictionRequest('zoneA', [2, 5, 15, 30, 60, 120]);

// const engine = new ARIMAEngine();
// const result = engine.predict(timeSeriesData, predictionRequest);

// console.log('Predictions:', result.predictions);
// console.log('Confidence Intervals:', result.confidenceIntervals);
// console.log('Metrics:', result.metrics);

const ARIMAEngine = require('./predictive-analytics-service/core/services/ARIMAEngine');
const PredictionRequest = require('./predictive-analytics-service/core/models/PredictionRequest');
const TimeSeriesData = require('./predictive-analytics-service/core/models/TimeSeriesData');
// const MockDataGenerator = require('./predictive-analytics-service/interfaces/mocks/MockDataGenerator');

// Manually define your data
const zoneId = 'zoneA';
const timestamps = [
  "2025-09-04T10:00:00Z",
  "2025-09-04T10:01:00Z",
  "2025-09-04T10:02:00Z",
  "2025-09-04T10:03:00Z",
  "2025-09-04T10:04:00Z"
];
const values = [54, 60, 110, 120, 125];

// Create the TimeSeriesData object
const timeSeriesData = new TimeSeriesData(zoneId, timestamps, values);

// Define your prediction request
const predictionRequest = new PredictionRequest('zoneA', [2, 5, 15, 30, 60, 120]);

const engine = new ARIMAEngine();
const result = engine.predict(timeSeriesData, predictionRequest);

//console.log('Predictions:', result.predictions); //THIS IS FOR ALL TIME INTERVALS
//console.log('Confidence Intervals:', result.confidenceIntervals);

// ...existing code to get result...
const predictions = result.predictions;

// Print only the last prediction for each interval
for (const interval in predictions) {
  const arr = predictions[interval];
  const lastValue = arr[arr.length - 1]; // or arr.at(-1)
  console.log(`Prediction after ${interval} minutes:`, lastValue);
}

// Optionally keep metrics output
console.log('Metrics:', result.metrics);
