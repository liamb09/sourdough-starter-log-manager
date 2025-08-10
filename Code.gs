function doGet(e) {
  return HtmlService.createHtmlOutputFromFile("index").addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function addEntry(d) {
  var body = DocumentApp.getActiveDocument().getBody();
  var data = JSON.parse(d);

  body.insertParagraph(0, `${data.starter}\n${data.flour}\n${data.water}`);
  body.insertParagraph(0, data.datetime).setHeading(DocumentApp.ParagraphHeading.HEADING2);

}
