function section4FAQ() {

    // gettting element to push faqs
    const faqContainer = document.getElementById("faqContainer")

    let faqArray = [
        {
            que: "What is the purpose of a laser cutter for sheet metal?",
            ans: "It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.",
            openImg: "../assets/qnaOpen.png",
            closeImg:"../assets/qnaClose.png"
        },
        {
            que: "What are the benefits of using aluminum tubing in manufacturing?",
            ans: "It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.",
            openImg: "../assets/qnaOpen.png",
            closeImg:"../assets/qnaClose.png"
        },
        {
            que: "How is aluminum tubing produced?",
            ans: "It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.",
            openImg: "../assets/qnaOpen.png",
            closeImg:"../assets/qnaClose.png"
        },
        {
            que: "What are the common applications of aluminum tubing?",
            ans: "It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.",
            openImg: "../assets/qnaOpen.png",
            closeImg:"../assets/qnaClose.png"
        },
        {
            que: "Can aluminum tubing be customized?",
            ans: "It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.",
            openImg: "../assets/qnaOpen.png",
            closeImg:"../assets/qnaClose.png"
        },
    ]

    
   
   
    faqArray.forEach((item) => {

        const div = document.createElement("div")
        div.classList.add("qnaContainer")

        const queContainer = document.createElement("div")
        queContainer.classList.add("queContainer")

        const que = document.createElement("div")
        que.classList.add("que")
        que.textContent = item.que

        const img = document.createElement("img")
        img.src = item.closeImg
        img.classList.add("faqIcon")

        const ans = document.createElement("div")
        ans.classList.add("ans")
        ans.textContent = item.ans
        ans.style.display = "none"

        queContainer.appendChild(que)
        queContainer.appendChild(img)

        div.appendChild(queContainer)
        div.appendChild(ans)

        faqContainer.appendChild(div)

        // Toggle logic
        queContainer.addEventListener("click", () => {

            if (ans.style.display === "none") {
                ans.style.display = "block"
                img.src = item.openImg
            } else {
                ans.style.display = "none"
                img.src = item.closeImg
            }

        })

    })
 }


window.section4FAQ=section4FAQ