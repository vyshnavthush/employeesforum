/*
  ORDERS & CIRCULARS LIST
  Add each new order here once. It then appears on the Orders page and, when it
  is one of the three newest by date, under "Latest releases" on the home page.

  date      DD-MM-YYYY
  category  "Central Govt", "State Govt", "KFB", "Accessibility" or "Service Rules"
  summary   One or two plain sentences, shown on the home page (optional)
  pdfUrl    PDF file name in this project, or a public link to it (optional)
*/
const ordersData = [
  {
    orderNo: "G.O.P-No.24/2026/TRANS",
    date: "18-09-2026",
    category: "State Govt",
    title: "Three wheelers, motor cycles and motor cars which are owned by the differently abled persons for their own use were exempted from payment of tax payable for vehicles under 15 lakhs",
    summary: "The purchase value limit for the motor vehicle tax exemption for differently abled persons rises from seven lakh to fifteen lakh rupees.",
    pdfUrl: "G.O.P-No.24-2026-TRANS.pdf"
  },
  {
    orderNo: "G.O.Rt No.147-2026-ITD",
    date: "25-07-2026",
    category: "State Govt",
    title: "Procurement of Windows-based desktops/laptops exclusively for use by visually impaired",
    summary: "Government offices may buy computers with licensed Windows for visually impaired employees who need Windows-based assistive technology, despite the open-source software policy.",
    pdfUrl: "G.O.Rt-No.147-2026-ITD.pdf"
  }
];
