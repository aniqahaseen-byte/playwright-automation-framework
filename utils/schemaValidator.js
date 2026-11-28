const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');

const ajv = new Ajv({ allErrors: true });
const cache = {};

/** Validates `data` against schemas/<name>.schema.json -> { valid, errors } */
function validateSchema(name, data) {
  if (!cache[name]) {
    const file = path.resolve(__dirname, '..', 'schemas', `${name}.schema.json`);
    cache[name] = ajv.compile(JSON.parse(fs.readFileSync(file, 'utf-8')));
  }
  const validate = cache[name];
  const valid = validate(data);
  return { valid, errors: valid ? '' : ajv.errorsText(validate.errors) };
}

module.exports = { validateSchema };
