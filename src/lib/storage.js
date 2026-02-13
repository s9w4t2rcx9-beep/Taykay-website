const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
const generateRef = () => 'TK' + Math.random().toString(36).substr(2, 7).toUpperCase();

function getCollection(key) {
  try {
    return JSON.parse(localStorage.getItem(`tk_${key}`) || '[]');
  } catch { return []; }
}

function setCollection(key, data) {
  localStorage.setItem(`tk_${key}`, JSON.stringify(data));
}

function addItem(key, item) {
  const collection = getCollection(key);
  const newItem = { ...item, id: item.id || generateId(), createdAt: new Date().toISOString() };
  collection.push(newItem);
  setCollection(key, collection);
  return newItem;
}

function getItems(key, filter = null) {
  const collection = getCollection(key);
  if (filter) return collection.filter(filter);
  return collection;
}

function getItem(key, id) {
  return getCollection(key).find(item => item.id === id) || null;
}

function updateItem(key, id, updates) {
  const collection = getCollection(key);
  const index = collection.findIndex(item => item.id === id);
  if (index === -1) return null;
  collection[index] = { ...collection[index], ...updates };
  setCollection(key, collection);
  return collection[index];
}

function deleteItem(key, id) {
  const collection = getCollection(key);
  setCollection(key, collection.filter(item => item.id !== id));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem('tk_session') || 'null');
  } catch { return null; }
}

function setSession(user) {
  localStorage.setItem('tk_session', JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem('tk_session');
}

export { generateId, generateRef, getCollection, setCollection, addItem, getItems, getItem, updateItem, deleteItem, getSession, setSession, clearSession };
