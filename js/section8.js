function section8PortfolioListing() {

  // getting element to push portfolio data
    const section8PortfolioContainer = document.getElementById("section8PortfolioContainer")

    const portfolioArray = [
        {
            text: "HDPE Fittings & Accessories",
            description: "Complete range of electrofusion and butt fusion fittings, including elbows, tees, reducers, and couplers for seamless pipe connections.",
            src:"../assets/portfolioImg1.png",
        },
        {
            text: "Professional Installation Services",
            description: "Expert installation and fusion welding services ensuring optimal system performance, compliance with standards, and long-term reliability.",
            src:"../assets/portfolioImg2.png",
        },
        {
            text: "PE-RT Heating Pipes",
            description: "Polyethylene of Raised Temperature resistance pipes ideal for underfloor heating, radiator connections, and hot water applications.",
            src:"../assets/portfolioImg1.png",
        },
    ]

    portfolioArray.forEach((item) => {
        const div = document.createElement('div')
        div.classList = "section8PortfolioWrapper"

        const wrapper = document.createElement('div')
        wrapper.classList = "section8wrapper"

        const text = document.createElement('p')
        text.classList = "section8Text"
        text.textContent = item.text
        
        const description = document.createElement('p')
        description.classList = "section8Description"
        description.textContent = item.description
        
        const img = document.createElement("img")
        img.classList = "section8img"
        img.src = item.src

        const btn = document.createElement('div')
        btn.classList = "section8Btn"
        btn.textContent="Learn More"

        wrapper.appendChild(text)
        wrapper.appendChild(description)
        div.appendChild(wrapper)
        div.appendChild(img)
        div.appendChild(btn)

        section8PortfolioContainer.appendChild(div)


    })
    
}

window.section8PortfolioListing = section8PortfolioListing