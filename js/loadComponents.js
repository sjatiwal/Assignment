function loadComponent(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
      //loading html page once its sectionload
      if (id === "section1") {
        window.sectino1CreateComponent();
      }
      if (id === "section2") {
        window.section2CreateTable()
      }
      if (id === "section3") {
        window.section3CreateBoxes()
      }
      if (id === "section4") {
        window.section4FAQ()
      }
       if (id === "section5") {
        window.section5InfoList()
      }
      if (id === "section6") {
        window.section6InfoDetails()
      }
      if (id == "section7") {
        window.section7user()
      }
      if (id === "section8") {
        window.section8PortfolioListing()
      }
      if (id === "section9") {
        window.section9Download()
      }
      if (id === "section11") {
        window.section11List()
      }
    });
}
//function to load respective sections html page
loadComponent("header", "components/header.html");
loadComponent("section1", "components/section1.html");
loadComponent("section2", "components/section2.html");
loadComponent("section3", "components/section3.html");
loadComponent("section4", "components/section4.html");
loadComponent("section5", "components/section5.html");
loadComponent("section6", "components/section6.html");
loadComponent("section7", "components/section7.html");
loadComponent("section8", "components/section8.html");
loadComponent("section9", "components/section9.html");
loadComponent("section10", "components/section10.html");
loadComponent("section11", "components/section11.html");
loadComponent("section12", "components/section12.html");
