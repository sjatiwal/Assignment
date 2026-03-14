function section6InfoDetails() {

  // getting element to push dynamic list
  const section6ListContainer = document.getElementById("section6ListContainer")
  const section6HeaderListContainer= document.getElementById("section6HeaderListContainer")

  const listArray = [
    {
      src: "../assets/verified.png",
      text:"PE100 grade material"
    },
    {
      src: "../assets/verified.png",
      text:"Optimal molecular weight distribution"
    },
  ]

  const headerList = ["Raw Material", "Extrusion", "Cooling", "Sizing", "Quality Control", "Marking", "Cutting", "Packaging"]
  
  let step = 1;
const stepBtn = document.getElementById("section6StepBtn");

const prevBtn = document.getElementById("section11NavBtnPrev");
  const nextBtn = document.getElementById("section11NavBtnNext");
  
nextBtn.addEventListener("click", () => {
    if (step <= 7) {
      step++;
      stepBtn.innerText = "Step " + step + "/8:" + headerList[step-1];
    }
});

prevBtn.addEventListener("click", () => {
  if (step > 1) {
    step--;
   stepBtn.innerText = "Step " + step + "/8:" + headerList[step-1];
  }
});
    

  headerList.forEach((item,index) => {
    
    const div = document.createElement("div")
    div.classList = "section6HeaderItem"
    div.textContent = item

    if(index === 0){
      div.classList="section6HeaderItem activesection6HeaderItem" 
    } 
    
    div.onclick = () => {

      document.querySelectorAll(".section6HeaderItem").forEach(el => {
        el.classList.remove("activesection6HeaderItem")
      })

      div.classList.add("activesection6HeaderItem")
    }

    section6HeaderListContainer.appendChild(div)

  })



    
    listArray.forEach((item) => {
        const div = document.createElement("div")
        div.classList.add("section6listWrappper")

        const img = document.createElement("img")
        img.src = item.src
        img.classList = "section6ListImg"

        const text = document.createElement('p')
        text.textContent=item.text
        text.classList= "section6text"

        div.appendChild(img)
        div.appendChild(text)

        section6ListContainer.appendChild(div)
    })
    
}

window.section6InfoDetails = section6InfoDetails