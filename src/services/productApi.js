// All communication with the DummyJSON API lives in this file.

import { RUPEES_PER_DOLLAR } from '../constants.js';

const BASE_URL = 'https://dummyjson.com/products';

// Only ask for the fields this app uses.
const FIELDS = 'title,description,category,price,rating,stock,brand,thumbnail';

async function request(url, options) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    // The component was removed and the request cancelled: not a real failure.
    if (error.name === 'AbortError') throw error;
    throw new Error('Could not reach the product server. Check your internet connection and try again.');
  }

  if (!response.ok) {
    throw new Error(`The product server returned an error (${response.status}). Please try again.`);
  }

  return response.json();
}

function sendJson(method, body) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

// GET: limit=0 returns every product instead of the default 30.
export async function fetchProducts(signal) {
  const data = await request(`${BASE_URL}?limit=0&select=${FIELDS}`, { signal });
  return data.products.map((product) => ({
    ...product,
    price: Math.round(product.price * RUPEES_PER_DOLLAR), // dollars to whole rupees
  }));
}

// POST: DummyJSON answers with the same id (195) every time because it does not
// store anything, so we create our own unique id and mark the product as local.
export async function addProduct(values) {
  await request(`${BASE_URL}/add`, sendJson('POST', values));
  return { ...values, id: Date.now(), isLocal: true };
}

// PUT: products created in this app do not exist on the server, so a request for
// them would return 404. Those are updated locally only.
export async function updateProduct(product, values) {
  if (!product.isLocal) {
    await request(`${BASE_URL}/${product.id}`, sendJson('PUT', values));
  }
  return { ...product, ...values };
}

// DELETE: the same rule applies to products created in this app.
export async function deleteProduct(product) {
  if (!product.isLocal) {
    await request(`${BASE_URL}/${product.id}`, { method: 'DELETE' });
  }
  return product.id;
}
