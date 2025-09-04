// Generates synthetic crowd data for testing
class MockDataGenerator {
  static generate(zoneId, length = 100) {
    const timestamps = Array.from({ length }, (_, i) => new Date(Date.now() - (length - i) * 60000).toISOString());
    const values = Array.from({ length }, () => Math.floor(50 + Math.random() * 100));
    return { zoneId, timestamps, values };
  }
}
module.exports = MockDataGenerator;
