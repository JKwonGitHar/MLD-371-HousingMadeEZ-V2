/* Furniture board: live data from the team's Google Sheet.
   Fill in the links below to switch the furniture page from sample listings to real ones.
   Leave csvUrl empty to keep showing the sample listings. */
window.HME_FURNITURE = {
  // Google Sheet: File > Share > Publish to web > choose the "Public" tab > Comma-separated values (.csv) > Publish
  csvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vROV7_qSLSnxSxKVMpvCn23lVKT0Zf1djx9MqSMBRQY3lservLvw6a9yH4fFe0fhu0i2-WcA76jl1WG/pub?gid=1097807031&single=true&output=csv",
  // Google Sheet, Settings tab: the value next to "Request link template"
  requestTemplate: "https://docs.google.com/forms/d/e/1FAIpQLSetU7o2EduufNyG3CR2ni6CoBPumV9jbT-9RsLXnc9xhBLlnA/viewform?usp=pp_url&entry.46842280=XLISTINGIDX&entry.1072692635=xemailx%40harvard.edu",
  // Google Sheet, Settings tab: the value next to "Sell form link"
  sellFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScGupX8btV8GQvGQoov3rV13ceP3tE0-mpqVPA9HbRCftXryA/viewform",
  // Google Sheet, Settings tab: the value next to "Report link template" (after running setup with the newest Code.gs).
  // Leave empty to hide the "Report" links.
  reportTemplate: "https://docs.google.com/forms/d/e/1FAIpQLSeSSE6PIWsEk4P5jyKQzR8yEs-f6UZY-IHDHdvpdQmmMx_9pQ/viewform?usp=pp_url&entry.1408116106=XLISTINGIDX&entry.1546231832=xemailx%40harvard.edu"
};
