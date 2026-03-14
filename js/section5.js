function section5InfoList() {

    // getting element to push infor details
    const section5InfoContainer = document.getElementById("section5InfoContainer")

    const infoArray = [
        {
            src: "url('../assets/infoBgImage.png')",
            text: "Fishnet Manufacturing",
            description:"High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications."
        },
        {
            src: "url('../assets/infoBgImage.png')",
            text: "Fishnet Manufacturing",
            description:"High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications."
        },
        {
            src: "url('../assets/infoBgImage.png')",
            text: "Fishnet Manufacturing",
            description:"High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications."
        },
        {
            src:"url('../assets/infoBgImage.png')",
            text: "Fishnet Manufacturing",
            description:"High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications."
        },
        {
            src: "url('../assets/infoBgImage.png')",
            text: "Fishnet Manufacturing",
            description:"High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications."
        },
        {
            src: "url('../assets/infoBgImage.png')",
            text: "Fishnet Manufacturing",
            description:"High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications."
         }
    ]

    infoArray.forEach((item) => {

        const div = document.createElement("div")
        div.classList.add("section5ImgInfodiv")

        div.style.backgroundImage = item.src

        const text = document.createElement('p')
        text.classList.add('section5InfoText')
        text.textContent=item.text

        
        const description = document.createElement('p')
        description.classList.add("section5InfoDescription")
        description.textContent = item.description
        
        div.appendChild(text)
        div.appendChild(description)

       section5InfoContainer.appendChild(div)
          
    })

 }


window.section5InfoList=section5InfoList