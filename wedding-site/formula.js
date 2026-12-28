function doPost(e) {
  try {
    const p = e.parameter || {};

    // Honeypot: jeśli bot wypełnił ukryte pole "strona", ignorujemy cicho
    if (p.strona) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      new Date(),
      p.goscie || '',
      p.obecnosc || '',
      p.poprawiny === 'tak' ? 'tak' : 'nie',
      p.nocleg === 'tak' ? 'tak' : 'nie',
      p.dieta || '',
      p.piosenka || '',
      p.telefon ? "'" + p.telefon : '', // apostrof chroni przed usuwaniem zera/plusa
      p.wiadomosc || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}