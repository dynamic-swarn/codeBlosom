const slidesData = [
    { img: "img1.webp", link: "shop.html" },
    { img: "mak.avif", link: "Sai/makeup.html" },
    { img: "foot.webp", link: "collection.html" }
];

const slides = document.getElementById("slides");

// STEP 1: Create slides
slidesData.forEach(item => createSlide(item));

// STEP 2: Clone first & last slide
const firstClone = slides.firstElementChild.cloneNode(true);
const lastClone = slides.lastElementChild.cloneNode(true);

slides.appendChild(firstClone);
slides.insertBefore(lastClone, slides.firstElementChild);

// STEP 3: Start from real first slide
let index = 1;
slides.style.transform = `translateX(-100%)`;

function createSlide(item) {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.innerHTML = `
    <img src="${item.img}">
    <div class="slide-content">
      <a href="${item.link}">Shop Now</a>
    </div>
  `;
    slides.appendChild(slide);
}

// STEP 4: Infinite sliding logic
function autoSlide() {
    index++;
    slides.style.transition = "transform 0.8s ease-in-out";
    slides.style.transform = `translateX(-${index * 100}%)`;

    // when reaching clone
    if (index === slides.children.length - 1) {
        setTimeout(() => {
            slides.style.transition = "none";
            index = 1;
            slides.style.transform = `translateX(-100%)`;
        }, 800);
    }
}

setInterval(autoSlide, 3000);


// Card for home page
const products = [
    { img: "clo.webp", name: "Clothes", text: "" },
    { img: "https://i.pinimg.com/originals/12/af/d3/12afd3e58c0b3b2880df4a24e6b382ab.jpg", name: "Makeup", text: "" },
    { img: "https://th.bing.com/th/id/R.48ac4d2efa0b9111416e94017291886e?rik=KC0mN5MkEylQMA&riu=http%3a%2f%2fcdn.shopify.com%2fs%2ffiles%2f1%2f1152%2f2058%2fproducts%2fproduct-image-498617767_900x.jpg%3fv%3d1523517997&ehk=GhMx3VRUb92dTmPKwA5mhYNdmL4ehV5xnqcAVAkzuNU%3d&risl=&pid=ImgRaw&r=0", name: "Shoes", text: "" }
];
const cards = document.getElementById("cards");

products.forEach(itemm => {
    cards.innerHTML += `
        <div class ="card">
            <img src = "${itemm.img}">
                <div class = "card-body">
                    <h3>${itemm.name}</h3>
                        <div class = "price">${itemm.text}</div>
                            <a href="Sai/makeup.html"><button>Show More</button></a>
                </div>
        </div>
    `;
});