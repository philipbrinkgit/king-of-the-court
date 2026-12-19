// King of the Court · inschrijvingen
// Dit script hoort in het Google-spreadsheet waar de inschrijvingen in komen.
// Hoe je het daar neerzet, staat in LEESMIJ.md.

const TABBLAD = "Inschrijvingen";
const MAX_PER_EDITIE = 80;   // rem tegen misbruik: meer regels per editie komen er niet in
const MAX_LENGTE = 40;

// De pagina vraagt de lijst op.
function doGet(e) {
  const editie = String((e && e.parameter && e.parameter.editie) || "");
  if (!geldigeEditie_(editie)) return antwoord_({ ok: false, fout: "Onbekende editie." });
  return antwoord_(Object.assign({ ok: true }, lijst_(editie)));
}

// Iemand schrijft zich in.
function doPost(e) {
  let gegevens;
  try {
    gegevens = JSON.parse(e.postData.contents);
  } catch (fout) {
    return antwoord_({ ok: false, fout: "Dat ging niet goed. Probeer het nog eens." });
  }

  const editie = String(gegevens.editie || "");
  const zoekt = gegevens.zoekt === true;
  const speler1 = netjes_(gegevens.speler1);
  const speler2 = zoekt ? "" : netjes_(gegevens.speler2);

  if (!geldigeEditie_(editie)) return antwoord_({ ok: false, fout: "Onbekende editie." });
  if (!speler1) return antwoord_({ ok: false, fout: "Vul je naam in." });
  if (!zoekt && !speler2) return antwoord_({ ok: false, fout: "Vul de naam van je partner in." });

  // Eén inschrijving tegelijk, zodat twee mensen elkaar niet overschrijven.
  const slot = LockService.getScriptLock();
  try {
    slot.waitLock(10000);
  } catch (fout) {
    return antwoord_({ ok: false, fout: "Het is even druk. Probeer het zo nog eens." });
  }

  try {
    const blad = tabblad_();
    const rijen = rijenVan_(blad, editie);
    if (rijen.length >= MAX_PER_EDITIE) {
      return antwoord_({ ok: false, fout: "De lijst zit vol. Stuur ons even een appje." });
    }
    const sleutel = (speler1 + "|" + speler2).toLowerCase();
    const dubbel = rijen.some(function (rij) {
      return (String(rij[2]) + "|" + String(rij[3])).toLowerCase() === sleutel;
    });
    if (dubbel) return antwoord_({ ok: false, fout: "Deze inschrijving staat er al op." });

    blad.appendRow([new Date(), editie, speler1, speler2, zoekt ? "ja" : ""]);
    return antwoord_(Object.assign({ ok: true }, lijst_(editie)));
  } finally {
    slot.releaseLock();
  }
}

function lijst_(editie) {
  const duos = [], zoekers = [];
  rijenVan_(tabblad_(), editie).forEach(function (rij) {
    const a = String(rij[2]), b = String(rij[3]);
    if (!a) return;
    if (b) duos.push({ a: a, b: b });
    else zoekers.push({ a: a });
  });
  return { duos: duos, zoekers: zoekers };
}

function rijenVan_(blad, editie) {
  const laatste = blad.getLastRow();
  if (laatste < 2) return [];
  // getDisplayValues: de editie komt terug zoals hij in het vak staat, ook als Google er een datum van maakte.
  return blad.getRange(2, 1, laatste - 1, 5).getDisplayValues().filter(function (rij) {
    return rij[1] === editie;
  });
}

function tabblad_() {
  const bestand = SpreadsheetApp.getActiveSpreadsheet();
  let blad = bestand.getSheetByName(TABBLAD);
  if (!blad) {
    blad = bestand.insertSheet(TABBLAD);
    blad.appendRow(["Tijdstip", "Editie", "Speler 1", "Speler 2", "Zoekt partner"]);
    blad.setFrozenRows(1);
    // Kolom Editie als platte tekst, zodat "2027-01-08" geen datum wordt.
    blad.getRange("B:B").setNumberFormat("@");
  }
  return blad;
}

function geldigeEditie_(editie) {
  return /^\d{4}-\d{2}-\d{2}$/.test(editie);
}

// Spaties opruimen, inkorten, en geen tekst die het spreadsheet als formule zou lezen.
function netjes_(tekst) {
  return String(tekst || "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[=+\-@'\s]+/, "")
    .slice(0, MAX_LENGTE);
}

function antwoord_(inhoud) {
  return ContentService.createTextOutput(JSON.stringify(inhoud))
    .setMimeType(ContentService.MimeType.JSON);
}
