const products = {
  rice: [
    { shop: "Shop A", price: 60 },
    { shop: "Shop B", price: 55 },
    { shop: "Shop C", price: 58 }
  ],

  milk: [
    { shop: "Shop A", price: 30 },
    { shop: "Shop B", price: 28 },
    { shop: "Shop C", price: 32 }
  ],

  sugar: [
    { shop: "Shop A", price: 45 },
    { shop: "Shop B", price: 42 },
    { shop: "Shop C", price: 44 }
  ]
};
function searchProduct() {
  let input = document.getElementById("productInput").value.toLowerCase();
  let resultDiv = document.getElementById("result");

  if (products[input]) {

    let data = products[input];
    let output = "<h3>Price Comparison:</h3>";

    let cheapest = data[0];

    data.forEach(item => {
      output += `<p>${item.shop} - ₹${item.price}</p>`;

      if (item.price < cheapest.price) {
        cheapest = item;
      }
    });

    output += `<h2>💡 Cheapest: ${cheapest.shop} (₹${cheapest.price})</h2>`;

    resultDiv.innerHTML = output;

  } else {
    resultDiv.innerHTML = "❌ Product not found! Try rice, milk, sugar";
  }
}