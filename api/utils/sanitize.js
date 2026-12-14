const DOMPurify = require('isomorphic-dompurify');

function sanitizePlain(value) {
  return DOMPurify.sanitize(String(value ?? ''), {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  }).trim();
}

module.exports = { sanitizePlain };
