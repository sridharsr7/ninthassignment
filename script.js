const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const searchInput = document.getElementById('search');
const contactsList = document.getElementById('contacts-list');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let editIndex = null;

function saveContacts() {
  localStorage.setItem('contacts', JSON.stringify(contacts));
}

function renderContacts(filter = "") {
  let filtered = contacts.filter(
    c =>
      c.name.toLowerCase().includes(filter.toLowerCase()) ||
      c.phone.includes(filter)
  );
  contactsList.innerHTML =
    filtered.length === 0
      ? "<div>No contacts found.</div>"
      : filtered
          .map(
            (c, i) => `
          <div class="contact-row">
            <span class="contact-info">${c.name} - ${c.phone}</span>
            <span class="contact-actions">
              <button class="edit-btn" onclick="editContact(${i})">Edit</button>
              <button class="delete-btn" onclick="deleteContact(${i})">Delete</button>
            </span>
          </div>
        `
          )
          .join("");
}

window.editContact = function (i) {
  nameInput.value = contacts[i].name;
  phoneInput.value = contacts[i].phone;
  document.getElementById('submit-btn').innerText = "Update";
  editIndex = i;
};

window.deleteContact = function (i) {
  if (confirm("Delete this contact?")) {
    contacts.splice(i, 1);
    saveContacts();
    renderContacts(searchInput.value);
    resetForm();
  }
};

function resetForm() {
  form.reset();
  document.getElementById('submit-btn').innerText = "Add Contact";
  editIndex = null;
}

form.onsubmit = e => {
  e.preventDefault();
  let name = nameInput.value.trim();
  let phone = phoneInput.value.trim();
  if (!name || !phone) return;
  if (editIndex !== null) {
    contacts[editIndex] = { name, phone };
    editIndex = null;
  } else {
    contacts.push({ name, phone });
  }
  saveContacts();
  renderContacts(searchInput.value);
  resetForm();
};

searchInput.oninput = () => renderContacts(searchInput.value);

renderContacts();

