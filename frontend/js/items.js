const API_BASE = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'index.html';
    return;
  }
  loadItems();
  document.getElementById('applyFilters').addEventListener('click', loadItems);
  const categorySelect = document.getElementById('categorySelect');
  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      loadItems();
    });
  }
  document.getElementById('logout').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
  });
});

async function loadItems() {
  const categorySelect = document.getElementById('categorySelect');
  const category = categorySelect ? categorySelect.value : '';
  const priceMin = document.getElementById('priceMin').value;
  const priceMax = document.getElementById('priceMax').value;
  let url = `${API_BASE}/items?`;
  if (category) url += `category=${category}&`;
  if (priceMin) url += `priceMin=${priceMin}&`;
  if (priceMax) url += `priceMax=${priceMax}&`;
  const response = await fetch(url, {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
  const items = await response.json();
  const container = document.getElementById('itemsContainer');
  container.innerHTML = '';
  items.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item';
    itemDiv.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p>Price: $${item.price}</p>
      <p>Category: ${item.category}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    container.appendChild(itemDiv);
  });
}

async function addToCart(itemId) {
  const response = await fetch(`${API_BASE}/cart/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ itemId, quantity: 1 })
  });
  const data = await response.json();
  alert(data.message);
}
