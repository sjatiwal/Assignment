function section7user() {

    // getting element to push comment data
    const section7CommentContainer = document.getElementById("section7CommentContainer")

    let commentArray = [
        {
            src: "../assets/comment.png",
            text: "Excellent support for specialized applications.",
            description: "The durability and performance of Meera's fishnet processing equipment has significantly improved our marine product quality. Excellent support for specialized applications.",
            profileImg: "../assets/profileImg.png",
            userName: "Carlos Mendoza",
            profession:"Operations Manager"
        },
        {
            src: "../assets/comment.png",
            text: "Excellent support for specialized applications.",
            description: "The durability and performance of Meera's fishnet processing equipment has significantly improved our marine product quality. Excellent support for specialized applications.",
            profileImg: "../assets/profileImg.png",
            userName: "Carlos Mendoza",
            profession:"Operations Manager"
        },
        {
            src: "../assets/comment.png",
            text: "Excellent support for specialized applications.",
            description: "The durability and performance of Meera's fishnet processing equipment has significantly improved our marine product quality. Excellent support for specialized applications.",
            profileImg: "../assets/profileImg.png",
            userName: "Carlos Mendoza",
            profession:"Operations Manager"
        },
        {
            src: "../assets/comment.png",
            text: "Excellent support for specialized applications.",
            description: "The durability and performance of Meera's fishnet processing equipment has significantly improved our marine product quality. Excellent support for specialized applications.",
            profileImg: "../assets/profileImg.png",
            userName: "Carlos Mendoza",
            profession:"Operations Manager"
        },
        {
            src: "../assets/comment.png",
            text: "Excellent support for specialized applications.",
            description: "The durability and performance of Meera's fishnet processing equipment has significantly improved our marine product quality. Excellent support for specialized applications.",
            profileImg: "../assets/profileImg.png",
            userName: "Carlos Mendoza",
            profession:"Operations Manager"
        }
    ]

    commentArray.forEach((item) => {
        const div = document.createElement('div')
        div.classList = "section7CommentConainer"

        const commentImg = document.createElement('img')
        commentImg.classList = "section7CommentImg"
        commentImg.src = item.src
        
        const text = document.createElement('p')
        text.classList = "section7Text"
        text.textContent = item.text
        
        const description = document.createElement('p')
        description.classList = "section7CommentDescription"
        description.textContent = item.description
        
        const userInfoMainContainer = document.createElement('div')
        userInfoMainContainer.classList ="section7UserInfoMainContainer"

        const profileImg = document.createElement('img')
        profileImg.classList = "section7ProfileImg"
        profileImg.src = item.profileImg
        
        const userInfoContainer = document.createElement('div')
        userInfoContainer.classList = "section7UserInfoContainer"

        const userName = document.createElement('p')
        userName.classList = "section7UserName"
        userName.textContent = item.userName

        const userProfession = document.createElement('p')
        userProfession.classList = "section7UserProfession"
        userProfession.textContent= item.profession

        userInfoContainer.appendChild(userName)
        userInfoContainer.appendChild(userProfession)

        userInfoMainContainer.appendChild(profileImg)
        userInfoMainContainer.appendChild(userInfoContainer)

        div.appendChild(commentImg)
        div.appendChild(text)
        div.appendChild(description)
        div.appendChild(userInfoMainContainer)

        section7CommentContainer.appendChild(div)

    })
    

}

window.section7user = section7user