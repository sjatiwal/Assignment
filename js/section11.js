function section11List() {

  // getting element to push details in rrespentive section
  const  section11AboutUsContainer =document.getElementById("section11AboutUsContainer")
  const  section11CategoriesContainer =document.getElementById("section11CategoriesContainer")
  const  section11ProductContainer =document.getElementById("section11ProductContainer")
  const section11ContactContainer = document.getElementById("section11ContactContainer")
    
    const aboutUsArray = ["About us"]
    const categoriesArray = ["Packaging Industry Solutions","Fishnet Manufacturing","PPMF/Tapes and Twines","FIBC and Woven Sack","Carpet and Rugs Industry","Technical Textiles"]
    const productsArray = ["Two For One Twister", "TPRS Twister Machine", "Ring Twisting Machines", "Covering Machines", "Heat Setting Equipment", "Servo Controlled Winders"]
    const contactArray = [
        {
            src: "../assets/locationImg.png",
            text:"2126, Road No. 2, GIDC Sachin, Surat - 394 230 Gujarat, India"
        },
        {
            src: "../assets/phoneImg.png",
            text:"+91-XXX-XXX-XXXX"
        },
        {
            src: "../assets/mailImg.png",
            text:"info@meeraind.com"
        },
        {
            src: "../assets/supportImg.png",
            text:"support@meeraind.com"
        }

    ]

    const socialArray = ["../assets/linkedinImg.png", "../assets/xImg.png", "../assets/instaImg.png"]
    

     aboutUsArray.forEach(item => {
    const p = document.createElement("p")
    p.classList = "section11ListItem"
    p.textContent = item
    section11AboutUsContainer.appendChild(p)
  })

  /* Categories */
  categoriesArray.forEach(item => {
    const p = document.createElement("p")
    p.classList = "section11ListItem" 
    p.textContent = item
    section11CategoriesContainer.appendChild(p)
  })

  /* Products */
  productsArray.forEach(item => {
    const p = document.createElement("p")
    p.classList = "section11ListItem"
    p.textContent = item
    section11ProductContainer.appendChild(p)
  })


  
  /* Contacts */
  contactArray.forEach(item => {

    const div = document.createElement("div")
    div.classList = "section11ContactItem" 

    const img = document.createElement("img")
    img.src = item.src
    img.classList = "section11ContactIcon"

    const text = document.createElement("p")
    text.classList = "section11ContactText"
    text.textContent = item.text

    div.appendChild(img)
    div.appendChild(text)

    section11ContactContainer.appendChild(div)
  })

  const borderDiv = document.createElement("div")
  borderDiv.classList = "section11BorderDiv"
  section11ContactContainer.appendChild(borderDiv)

  /* Social Icons */

  const socialDiv = document.createElement("div")
  socialDiv.classList = "section11SocialContainer"
  


  socialArray.forEach(src => {

    const img = document.createElement("img")
    img.src = src
    img.classList.add("section11SocialIcon")
    socialDiv.appendChild(img)
  })

  section11ContactContainer.appendChild(socialDiv)

}

window.section11List= section11List