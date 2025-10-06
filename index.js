const docEl = document.documentElement;

//
// Background Changer:

const rndBgBtn = document.getElementById("rnd-bg-btn");
rndBgBtn.addEventListener("click", () => {
  docEl.style.setProperty("--nautral-cold", getRndHex());
});

function getRndHex() {
  const rndHex = [];

  // const allHexChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
  // only using values higher then 7 so the rnd bg contrast the text
  // prettier-ignore
  const lightHexChars = ["7", "8", "9", "A", "B", "C", "D", "E", "F"];

  for (i = 0; i < 6; i++) {
    rndHex.push(
      lightHexChars[Math.floor(Math.random() * lightHexChars.length)]
    );
  }
  rndHex.unshift("#");
  return rndHex.join("").trim();
}

document.getElementById("reset-btn").addEventListener("click", () => {
  if (
    getComputedStyle(docEl).getPropertyValue("--nautral-cold").trim() !==
    "#efeee5"
  ) {
    resetBg();
    console.log("bgReset");
  }
});
function resetBg() {
  docEl.style.setProperty("--text", "#232a2b");
  docEl.style.setProperty("--nautral-warm", "#f0e2d2");
  docEl.style.setProperty("--nautral-cold", "#efeee5");
  docEl.style.setProperty("--accent", "#d18266");
  docEl.style.setProperty("--primary-warm", "#5b6d92");
  docEl.style.setProperty("--primary-cold", "#d5e3e6");
}

//
// Font Changer:

const fontRadios = document.querySelectorAll('input[name="font"]');

fontRadios.forEach((radio) => {
  radio.addEventListener("change", (event) => {
    docEl.style.setProperty("--font", event.target.value);
  });
});

window.addEventListener(
  "DOMContentLoaded",
  () => (document.getElementById("segoe-ui").checked = true)
); // sets defualt font to Segoe UI

//
// Product Card Generator:

const productCatalog = document.getElementById("product-catalog");

const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productImg = document.getElementById("product-img");

window.addEventListener("DOMContentLoaded", () => {
  newProductCard("Template Card", "100", "");
}); // defualt Template Card - Just for Demonstration

document.getElementById("clear-product-btn").addEventListener("click", () => {
  while (productCatalog.firstChild) {
    productCatalog.firstChild.remove();
  }
});

document
  .getElementById("product-btn")
  .addEventListener("click", () =>
    newProductCard(productName.value, productPrice.value, productImg.files[0])
  );

function newProductCard(name, price, img) {
  if (!name) return; // return if required field is empty
  if (!price) return; // return if required field is empty

  const cardArticle = document.createElement("article");
  cardArticle.classList.add("card-article");

  const cardH3 = document.createElement("h3");
  cardH3.classList.add("card-h3");
  cardH3.textContent = name;

  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img");

  if (!img) {
    cardImg.src = "images/no-img-wbg.png";
  } else {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      cardImg.src = fileReader.result;
    };
    fileReader.readAsDataURL(img);
  }

  const cardPrice = document.createElement("p");
  cardPrice.classList.add("card-p");
  cardPrice.textContent = `Price: ${price}`;

  const cardBtn = document.createElement("button");
  cardBtn.textContent = `×`;
  cardBtn.classList.add("card-btn");
  cardBtn.title = "REMOVE CARD";
  cardBtn.addEventListener("click", () => {
    cardArticle.remove();
  });

  cardArticle.append(cardH3, cardImg, cardPrice, cardBtn);
  productCatalog.append(cardArticle);

  document
    .querySelectorAll(".product-input")
    .forEach((input) => (input.value = ""));
}

document.getElementById("multiple-btn").addEventListener("click", () => {
  let multiple = document.getElementById("multiple-input").value;
  if (multiple > 10) multiple = 10; // accidentally made 10000 and my pc did not like it :)
  for (i = 0; i < multiple; i++) {
    newProductCard("Template Card", "100", "");
  }
  document.getElementById("multiple-input").value = "";
});

/* 
First Attempt - works but messy:
 - "Tried using the Objects and Arrays more"

const productInput = Array.from(document.querySelectorAll(".product-input"));
const productCatalog = document.getElementById("product-catalog");

document
  .getElementById("product-btn")
  .addEventListener("click", newProductCard);


function newProductCard() {
  const products = [];
  const productItem = {};

  productItem.name = productInput.find(
    (input) => input.id === "product-name"
  ).value;

  productItem.info = productInput.find(
    (input) => input.id === "product-info"
  ).value;

  const userImgFile = productInput.find((input) => input.id === "product-img")
    .files[0];

  if (!userImgFile) {
    console.log("no img selected");
    productItem.img = "images/no-img-wbg.png";
    addProduct(productItem);
  } else {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      productItem.img = fileReader.result;
      addProduct(productItem);
    };
    fileReader.readAsDataURL(userImgFile);
  }

  function addProduct(product) {
    products.push(product);

    const cardArticle = document.createElement("article");
    cardArticle.classList.add("card-article");

    const cardH3 = document.createElement("h3");
    cardH3.classList.add("card-h3");
    cardH3.textContent = product.name;

    const cardImg = document.createElement("img");
    cardImg.classList.add("card-img");
    cardImg.src = product.img;

    const cardPrice = document.createElement("p");
    cardPrice.classList.add("card-info");
    cardPrice.textContent = product.info;

    cardArticle.append(cardH3, cardImg, cardPrice);
    productCatalog.append(cardArticle);

    productInput.forEach((input) => (input.value = ""));
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  await new Promise((r) => setInterval(r, 3000));
  console.log(productCatalog.children);
});

*/
