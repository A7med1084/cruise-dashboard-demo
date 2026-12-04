"use strict";

/* ================= seed data (demo) ================= */
const SEED_CRUISES = [
  { id: 1, name: "Ms Luna Nile Cruise", route: "Luxor – Aswan", nights: "3 or 4 Nights", category: "5-Star", price: 450, status: "Active" },
  { id: 2, name: "Paradise Nile Cruise", route: "Luxor – Aswan", nights: "3 or 4 Nights", category: "5-Star", price: 430, status: "Active" },
  { id: 3, name: "Kleos Nile Cruise", route: "Aswan – Luxor", nights: "3 or 4 Nights", category: "5-Star", price: 465, status: "Active" },
  { id: 4, name: "M/S Semiramis II Nile Cruise", route: "Luxor – Aswan", nights: "4 Nights", category: "Luxury", price: 620, status: "Active" },
  { id: 5, name: "Royal Princess Nile Cruise", route: "Luxor – Aswan", nights: "7 Nights", category: "Luxury", price: 980, status: "Active" },
  { id: 6, name: "LA Sara Nile Cruise", route: "Aswan – Luxor", nights: "3 Nights", category: "Deluxe", price: 390, status: "Hidden" },
  { id: 7, name: "Dahabiya Nour El Nil", route: "Esna – Aswan", nights: "4 Nights", category: "Dahabiya", price: 1250, status: "Active" },
  { id: 8, name: "Dahabiya Amoura", route: "Esna – Aswan", nights: "3 Nights", category: "Dahabiya", price: 1100, status: "Active" },
];

const SEED_BOOKINGS = [
  { id: 1, guest: "Priya Shah", contact: "priya@example.com", cruise: "Dahabiya Nour El Nil", date: "2026-12-18", people: 2, status: "New" },
  { id: 2, guest: "Sophia Reynolds", contact: "+44 7000 000000", cruise: "Ms Luna Nile Cruise", date: "2026-12-22", people: 4, status: "Contacted" },
  { id: 3, guest: "Olivia & James Carter", contact: "olivia@example.com", cruise: "Royal Princess Nile Cruise", date: "2027-01-05", people: 2, status: "Confirmed" },
  { id: 4, guest: "Lukas Meyer", contact: "lukas@example.com", cruise: "Paradise Nile Cruise", date: "2027-01-12", people: 3, status: "New" },
  { id: 5, guest: "Emma Wilson", contact: "+1 555 000 0000", cruise: "M/S Semiramis II Nile Cruise", date: "2027-02-02", people: 2, status: "Confirmed" },
  { id: 6, guest: "Yuki Tanaka", contact: "yuki@example.com", cruise: "Kleos Nile Cruise", date: "2027-02-14", people: 2, status: "New" },
];

const SEED_OFFERS = [
  { id: 1, title: "Winter Sale — 20% off", text: "20% off on all Deluxe Nile cruises from 20 Nov to 20 Dec.", active: true },
  { id: 2, title: "Honeymoon Dahabiya Package", text: "Private dahabiya sailing with a sunset dinner on deck for couples.", active: true },
  { id: 3, title: "Early Bird — Book 3 months ahead", text: "Extra 10% off when the sailing is booked 3 months or more in advance.", active: false },
];

const CHART_DATA = [
  { month: "Aug", value: 22 },
  { month: "Sep", value: 31 },
  { month: "Oct", value: 45 },
  { month: "Nov", value: 58 },
  { month: "Dec", value: 74 },
  { month: "Jan", value: 63 },
];

/* ================= storage ================= */
function load(key, seed) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : structuredClone(seed);
  } catch {
    return structuredClone(seed);
  }
}
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let cruises = load("ect_cruises", SEED_CRUISES);
let bookings = load("ect_bookings", SEED_BOOKINGS);
let offers = load("ect_offers", SEED_OFFERS);

/* ================= view switching ================= */
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((i) => i.classList.remove("active"));
    views.forEach((v) => v.classList.remove("active"));
    item.classList.add("active");
    document.querySelector(`#view-${item.dataset.view}`).classList.add("active");
  });
});

/* ================= helpers ================= */
function statusClass(status) {
  return status.toLowerCase().replace(" ", "-");
}
function statusPill(status) {
  return `<span class="status ${statusClass(status)}">${status}</span>`;
}

/* ================= overview ================= */
function renderStats() {
  const newCount = bookings.filter((b) => b.status === "New").length;
  document.querySelector("#stat-cruises").textContent = cruises.filter(
    (c) => c.status === "Active",
  ).length;
  document.querySelector("#stat-new").textContent = newCount;
  document.querySelector("#stat-confirmed").textContent = bookings.filter(
    (b) => b.status === "Confirmed",
  ).length;
  document.querySelector("#new-count").textContent = newCount;
}

function renderChart() {
  const max = Math.max(...CHART_DATA.map((d) => d.value));
  document.querySelector("#chart").innerHTML = CHART_DATA.map(
    (d) => `
      <div class="bar-wrap">
        <strong>${d.value}</strong>
        <div class="bar" style="height: ${Math.round((d.value / max) * 120)}px"></div>
        <span>${d.month}</span>
      </div>`,
  ).join("");
}

function renderLatest() {
  document.querySelector("#latest-inquiries").innerHTML = bookings
    .slice(0, 5)
    .map(
      (b) => `
      <tr>
        <td>${b.guest}</td><td>${b.cruise}</td><td>${b.date}</td>
        <td>${b.people}</td><td>${statusPill(b.status)}</td>
      </tr>`,
    )
    .join("");
}

/* ================= cruises ================= */
const cruisesBody = document.querySelector("#cruises-body");
const cruisesEmpty = document.querySelector("#cruises-empty");
const searchInput = document.querySelector("#cruise-search");

function renderCruises() {
  const query = searchInput.value.trim().toLowerCase();
  const list = cruises.filter((c) => c.name.toLowerCase().includes(query));
  cruisesEmpty.hidden = list.length > 0;
  cruisesBody.innerHTML = list
    .map(
      (c) => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.route}</td>
        <td>${c.nights}</td>
        <td>${c.category}</td>
        <td>$${c.price}</td>
        <td>${statusPill(c.status)}</td>
        <td>
          <div class="row-actions">
            <button class="icon-btn" data-edit="${c.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-btn danger" data-delete="${c.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>`,
    )
    .join("");

  cruisesBody.querySelectorAll("[data-edit]").forEach((btn) =>
    btn.addEventListener("click", () => openModal(Number(btn.dataset.edit))),
  );
  cruisesBody.querySelectorAll("[data-delete]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const cruise = cruises.find((c) => c.id === Number(btn.dataset.delete));
      if (confirm(`Delete "${cruise.name}"?`)) {
        cruises = cruises.filter((c) => c.id !== cruise.id);
        save("ect_cruises", cruises);
        renderCruises();
        renderStats();
      }
    }),
  );
}
searchInput.addEventListener("input", renderCruises);

/* ================= cruise form modal ================= */
const modal = document.querySelector("#modal");
const form = document.querySelector("#cruise-form");
let editingId = null;

function openModal(id = null) {
  editingId = id;
  document.querySelector("#modal-title").textContent = id ? "Edit Cruise" : "Add Cruise";
  if (id) {
    const c = cruises.find((x) => x.id === id);
    document.querySelector("#c-name").value = c.name;
    document.querySelector("#c-route").value = c.route;
    document.querySelector("#c-nights").value = c.nights;
    document.querySelector("#c-category").value = c.category;
    document.querySelector("#c-price").value = c.price;
    document.querySelector("#c-status").value = c.status;
  } else {
    form.reset();
  }
  modal.hidden = false;
}
function closeModal() {
  modal.hidden = true;
}
document.querySelector("#add-cruise-btn").addEventListener("click", () => openModal());
document.querySelector("#modal-cancel").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = {
    name: document.querySelector("#c-name").value.trim(),
    route: document.querySelector("#c-route").value,
    nights: document.querySelector("#c-nights").value,
    category: document.querySelector("#c-category").value,
    price: Number(document.querySelector("#c-price").value),
    status: document.querySelector("#c-status").value,
  };
  if (editingId) {
    const c = cruises.find((x) => x.id === editingId);
    Object.assign(c, data);
  } else {
    cruises.push({ id: Date.now(), ...data });
  }
  save("ect_cruises", cruises);
  closeModal();
  renderCruises();
  renderStats();
});

/* ================= bookings ================= */
const BOOKING_STATUSES = ["New", "Contacted", "Confirmed", "Cancelled"];
function renderBookings() {
  document.querySelector("#bookings-body").innerHTML = bookings
    .map(
      (b) => `
      <tr>
        <td><strong>${b.guest}</strong></td>
        <td>${b.contact}</td>
        <td>${b.cruise}</td>
        <td>${b.date}</td>
        <td>${b.people}</td>
        <td>
          <select class="status-select" data-booking="${b.id}">
            ${BOOKING_STATUSES.map(
              (s) => `<option ${s === b.status ? "selected" : ""}>${s}</option>`,
            ).join("")}
          </select>
        </td>
      </tr>`,
    )
    .join("");

  document.querySelectorAll("[data-booking]").forEach((select) =>
    select.addEventListener("change", () => {
      const booking = bookings.find((b) => b.id === Number(select.dataset.booking));
      booking.status = select.value;
      save("ect_bookings", bookings);
      renderStats();
      renderLatest();
    }),
  );
}

/* ================= offers ================= */
function renderOffers() {
  document.querySelector("#offers-list").innerHTML = offers
    .map(
      (o) => `
      <div class="offer-card">
        <h3>${o.title}</h3>
        <p>${o.text}</p>
        <div class="switch-row">
          <span>${o.active ? "Offer is live" : "Offer is off"}</span>
          <input type="checkbox" class="switch" data-offer="${o.id}" ${o.active ? "checked" : ""} />
        </div>
      </div>`,
    )
    .join("");

  document.querySelectorAll("[data-offer]").forEach((toggle) =>
    toggle.addEventListener("change", () => {
      const offer = offers.find((o) => o.id === Number(toggle.dataset.offer));
      offer.active = toggle.checked;
      save("ect_offers", offers);
      renderOffers();
    }),
  );
}

/* ================= init ================= */
renderStats();
renderChart();
renderLatest();
renderCruises();
renderBookings();
renderOffers();
