const shoes = [
  {
    name: "Running Sneakers",
    price: "$49",
    image: "https://via.placeholder.com/220x150?text=Running+Shoes"
  },
  {
    name: "Classic Casual",
    price: "$59",
    image: "https://via.placeholder.com/220x150?text=Casual+Shoes"
  },
  {
    name: "Sports Pro",
    price: "$79",
    image: "https://via.placeholder.com/220x150?text=Sports+Shoes"
  }
];

const productList = document.getElementById("product-list");

shoes.forEach(shoe => {
  const card = document.createElement("div");
  card.classList.add("product");

  card.innerHTML = `
    <img src="${shoe.image}" alt="${shoe.name}">
    <h3>${shoe.name}</h3>
    <p>${shoe.price}</p>
    <button>Buy Now</button>
  `;

  productList.appendChild(card);
});