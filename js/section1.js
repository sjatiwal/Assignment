function sectino1CreateComponent() {

  //getting element to push respective content
  const slider = document.getElementById("slider");
  const certificationContainer = document.getElementById("certification");
  const featuresContainer = document.getElementById("features")
  const sponsorContainer = document.getElementById('sponsorContainer')

  const images = [
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
    "../assets/noImage.png",
  ];
  
  const certificationArray = [
    {
      src: "../assets/logoBIS.png",
      text:"BIS Certified"
    },
    {
      src: "../assets/logoISO.png",
      text:"ISO Certified"
    },
    {
      src: "../assets/logoCE.png",
      text:"CE Certified"
    }
  ]

  const sponsorLogo = [
    "../assets/sponsorLogo.png",
    "../assets/sponsorLogo.png",
    "../assets/sponsorLogo.png",
    "../assets/sponsorLogo.png",
    "../assets/sponsorLogo.png",
    "../assets/sponsorLogo.png"
  ]

  const featuresArray = [
    {
      src: "../assets/verified.png",
      text:"Leak-Proof Fusion Joints"
    },
    {
      src: "../assets/verified.png",
      text:"Chemical Resistance"
    },
    {
      src: "../assets/verified.png",
      text:"50+ Year Service Life"
    },
    {
      src: "../assets/verified.png",
      text:"Flexible Installation"
    },
    {
      src: "../assets/verified.png",
      text:"Flexible Installation"
    },
  ]

  images.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "slide";
    slider.appendChild(img);
  });

  certificationArray.forEach((item) => {
   // Outer div
  const div = document.createElement("div");
  div.className = "certificationCard";

  // Image
  const img = document.createElement("img");
  img.src = item.src;
  img.className = "certificationImage";

  // Text
  const text = document.createElement("p");
  text.textContent = item.text;
  text.className = "certificationText";

  // Append image + text inside div
  div.appendChild(img);
  div.appendChild(text);

  // Append div inside certification container
  certificationContainer.appendChild(div);
  })


  featuresArray.forEach((item) => {
  // Outer div
  const div = document.createElement("div");
  div.className = "featuresCard";

  // Image
  const img = document.createElement("img");
  img.src = item.src;
  img.className = "featuresImage";

  // Text
  const text = document.createElement("p");
  text.textContent = item.text;
  text.className = "featuresText";

  // Append image + text inside div
  div.appendChild(img);
  div.appendChild(text);
    
  
  // Append div inside features container
  featuresContainer.appendChild(div)
  })


  sponsorLogo.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "sponsorImage";
    sponsorContainer.appendChild(img);
  })
  

  //zoom image functionality
const img = document.getElementById("mainImage");
const lens = document.getElementById("zoomLens");
const preview = document.getElementById("zoomPreview");

const zoomLevel = 2.5;

preview.style.backgroundImage = `url(${img.src})`;

img.addEventListener("mouseenter",()=>{
lens.style.display="flex";
});

img.addEventListener("mouseleave",()=>{
lens.style.display="none";
});

img.addEventListener("mousemove",moveLens);

function moveLens(e){

const rect = img.getBoundingClientRect();

let x = e.clientX - rect.left - lens.offsetWidth/2;
let y = e.clientY - rect.top - lens.offsetHeight/2;

if(x < 0) x = 0;
if(y < 0) y = 0;

if(x > img.width - lens.offsetWidth)
x = img.width - lens.offsetWidth;

if(y > img.height - lens.offsetHeight)
y = img.height - lens.offsetHeight;

lens.style.left = x+"px";
lens.style.top = y+"px";

preview.style.backgroundSize =
(img.width * zoomLevel)+"px "+(img.height * zoomLevel)+"px";

preview.style.backgroundPosition =
"-"+(x * zoomLevel)+"px -" +(y * zoomLevel)+"px";

}

// handling zoom image position
img.addEventListener("mousemove", (e) => {

  const previewWidth = preview.offsetWidth;
  const previewHeight = preview.offsetHeight;

  let x = e.pageX + 60;
  let y = e.pageY;

  // prevent going outside right edge
  if (x + previewWidth > window.innerWidth) {
    x = window.innerWidth - previewWidth - 10;
  }

  // prevent going outside bottom edge
  if (y + previewHeight > window.innerHeight) {
    y = window.innerHeight - previewHeight - 10;
  }

  // prevent going outside left
  if (x < 0) {
    x = 10;
  }

  // prevent going outside top
  if (y < 0) {
    y = 10;
  }

  preview.style.left = x + "px";
  preview.style.top = 0 + "px";

});
}

window.sectino1CreateComponent = sectino1CreateComponent;