function section3CreateBoxes() {

    // getting element to push info details
    const section3BoxContainer = document.getElementById("section3BoxContainer")

    const boxData = [
        {
            src: "../assets/bag.png",
            text: "Superior Chemical Resistance",
            description:"HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments."
        },
        {
            src: "../assets/needle.png",
            text: "Exceptional Flexibility & Durability",
            description:"HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments."
        },
        {
            src: "../assets/package.png",
            text: "Leak-Proof Fusion Welding",
            description:"HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments."
        },
        {
            src: "../assets/gearFine.png",
            text: "Cost-Effective Long-Term Solution",
            description:"HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments."
        },
        {
            src: "../assets/gearFine.png",
            text: "Environmentally Sustainable",
            description:"HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments."
        },
        {
            src: "../assets/gearFine.png",
            text: "Certified Quality Assurance",
            description:"HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments."
        },

    ]


 boxData.forEach((item) => {
  const div = document.createElement("div");
  div.className = "boxItemContainer";

  
  const img = document.createElement("img");
  img.src = item.src;
  img.className = "boxImage";

  const text = document.createElement("p");
  text.textContent = item.text;
  text.className = "boxText";
     
  const description = document.createElement("p");
  description.textContent = item.description;
  description.className = "boxDescription";

 
  div.appendChild(img);
  div.appendChild(text);
  div.appendChild(description)
     

  section3BoxContainer.appendChild(div);
  })
}

window.section3CreateBoxes = section3CreateBoxes;