// Validates input data
class DataValidation {
  static validate(data) {
    return Array.isArray(data.values) && data.values.length > 0;
  }
}
module.exports = DataValidation;
