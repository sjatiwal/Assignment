function section9Download() {

    // getting element to push download list
    const section9DownloadContainer = document.getElementById("section9DownloadContainer")
    
    const downloadArray = ["HDPE Pipe Installation Manual (PDF)", "Maintenance & Inspection Handbook (PDF)", "Engineering Specifications Sheet (PDF)"]
    
    downloadArray.forEach((item) => {
        const div = document.createElement("div")
        div.classList = 'section9DownloadItemWrapper'

        const text = document.createElement("p")
        text.classList = "section9Text"
        text.textContent = item

        const downloadWrapper = document.createElement('div')
        downloadWrapper.classList = "section9DownloadWrapper"
        const downloadText = document.createElement('p')
        downloadText.classList = "section9DownloadText"
        downloadText.textContent = "Download Pdf"

        const downloadImg = document.createElement('img')
        downloadImg.src = "../assets/downloadImg.png",
        downloadImg.classList = "section9DownloadImg"
          
        downloadWrapper.appendChild(downloadText)
        downloadWrapper.appendChild(downloadImg)


        div.appendChild(text)
        div.appendChild(downloadWrapper)

        section9DownloadContainer.appendChild(div)

    })
 }

window.section9Download = section9Download