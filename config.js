// Edit this file to match the Baron API docs and your wording.
module.exports = {
  // How the key is sent. Change to match the docs.
  authHeader: 'Authorization',            // e.g. 'x-api-key'
  authPrefix: 'Bearer ',                  // e.g. '' if the docs use a raw key
  method: 'POST',                         // 'GET' or 'POST'
  // Build the request from the phone number (digits only, with country code).
  buildRequest: (phone) => ({ body: { number: '+' + phone } }),   // GET: return { query: { phone } }
  // Turn Baron's JSON reply into true (banned) / false (not banned).
  // Adjust the field name to what the docs return.
  isBanned: (data) => data.banned === true,
  messages: {
    banned:    '☠️ CONFIRMED BANNED\nFUCKED BY HE IS LEGACY',
    notBanned: 'NUMBER NOT BANNED\nNUMBER NOT BAN YET'
  }
};
