document.getElementById("saveContact").addEventListener("click", function () {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Triyatna;Agus;;;",
    "FN:Agus Triyatna",
    "ORG:PT Cakrawala Rentalindo Sejahtera",
    "TITLE:Purchasing",
    "TEL;TYPE=CELL,VOICE:+6285884726350",
    "EMAIL;TYPE=WORK:agus.triyatna@cakrawalarentalindo.com",
    "ADR;TYPE=WORK:;;Rukan The Fifty No. 10, Jalan Arteri Kelapa Gading;Jakarta;;14250;Indonesia",
    "TEL;TYPE=WORK,VOICE:+622129574570",
    "URL:https://www.cakrawalarentalindo.com",
    "END:VCARD"
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Agus-Triyatna.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
