window.addToCart = function(name, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ name: name, price: price, qty: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));

  // Update totalAmount every time cart changes
  let total = cart.reduce((sum, item) => sum + item.price);
  localStorage.setItem('totalAmount', total);

  alert(name + ' added to cart!');
};

window.buyNow = function(name, price) {
  addToCart(name, price);
  window.location.href = 'cart.html';  // go to cart first so total is visible
};

window.openCart = function() {
  window.location.href = 'cart.html';
};