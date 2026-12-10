// Basirah email relay (free). Sends email FROM the Gmail account that owns this script (ehsankey.ek@gmail.com).
// Paste this whole file at script.google.com while signed in as that account. Steps: email-relay/README.md
// Limit: Gmail lets a free account email about 100 people a day through Apps Script.

function doPost(e) {
  var reply = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  try {
    var b = JSON.parse(e.postData.contents);
    var key = PropertiesService.getScriptProperties().getProperty('RELAY_KEY');
    if (!key || key.length < 24 || b.key !== key) return reply({ ok: false, error: 'not allowed (the relay key does not match)' });
    var to = String(b.to || '').trim();
    if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(to)) return reply({ ok: false, error: 'not a valid email address' });
    if (MailApp.getRemainingDailyQuota() < 1) return reply({ ok: false, error: 'the Gmail daily limit is reached; it resets within 24 hours' });
    MailApp.sendEmail({
      to: to,
      subject: String(b.subject || 'A message from Basirah').slice(0, 200),
      body: String(b.text || ''),
      htmlBody: b.html ? String(b.html) : undefined,
      name: String(b.name || 'Basirah by EhsanKey').slice(0, 60)
    });
    return reply({ ok: true, remaining: MailApp.getRemainingDailyQuota() });
  } catch (err) {
    return reply({ ok: false, error: String((err && err.message) || err).slice(0, 200) });
  }
}

// Run this once from the editor (select "setup", press Run). It creates the secret key and shows it in the log.
function setup() {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty('RELAY_KEY');
  if (!key) { key = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); props.setProperty('RELAY_KEY', key); }
  Logger.log('Your EMAIL_RELAY_KEY is: ' + key);
  Logger.log('Emails you can still send today: ' + MailApp.getRemainingDailyQuota());
}
