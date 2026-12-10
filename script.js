// 1. REGIONAL BRANCH DATA WITH INTERACTIVE GALLERY & MAP QUERIES
const branchesData = [
  {
    id: "addis",
    region: "Addis Ababa",
    name: "Addis Ababa Headquarters (Churchill Ave)",
    address: "Churchill Avenue, Arada Sub-City, Addis Ababa",
    hours: "Mon - Fri: 8:30 AM - 5:30 PM",
    phone: "+251 11 155 3899",
    services: "e-Passport, Visa Extension, Residency, Foreign National ID",
    description:
      "The central command and processing headquarters for Ethiopian Immigration and Citizenship Service, handling diplomatic, urgent, and national identity services.",
    mapQuery: "Immigration+and+Citizenship+Service+Addis+Ababa+Ethiopia",
    images: [
      "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "bahirdar",
    region: "Amhara",
    name: "Bahir Dar Regional Branch",
    address: "Kebele 14, Near Tana Sub-City Admin, Bahir Dar",
    hours: "Mon - Fri: 8:30 AM - 5:30 PM",
    phone: "+251 58 220 4512",
    services: "New e-Passport, Passport Renewal, Vital Registration",
    description:
      "Serving citizens across the Amhara region with biometric passport enrollment, collection, and regional immigration clearance.",
    mapQuery: "Bahir+Dar+Ethiopia",
    images: [
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "adama",
    region: "Oromia",
    name: "Adama Regional Branch",
    address: "Bole Sub-City, Main Expressway Corridor, Adama",
    hours: "Mon - Fri: 8:30 AM - 5:30 PM",
    phone: "+251 22 111 7820",
    services: "Passport Issuance, Work Permit Verification, Travel Documents",
    description:
      "Key Oromia regional hub providing rapid biometric processing and travel documentation for central and eastern Oromia.",
    mapQuery: "Adama+Ethiopia",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "mekelle",
    region: "Tigray",
    name: "Mekelle Regional Branch",
    address: "Hawelti Sub-City, Mekelle",
    hours: "Mon - Fri: 8:30 AM - 5:30 PM",
    phone: "+251 34 440 6190",
    services: "e-Passport Enrollment, Renewal & Civil Documentation",
    description:
      "Regional immigration office serving northern Ethiopia with citizen passport processing and cross-border travel verification.",
    mapQuery: "Mekelle+Ethiopia",
    images: [
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "hawassa",
    region: "Sidama",
    name: "Hawassa Regional Branch",
    address: "Tabor Sub-City, Near Lake Hawassa Boulevard, Hawassa",
    hours: "Mon - Fri: 8:30 AM - 5:30 PM",
    phone: "+251 46 220 9341",
    services: "e-Passport, Investor Residency Support, Travel Clearance",
    description:
      "Serving Sidama and southern regions with full biometric passport services and investor immigration support.",
    mapQuery: "Hawassa+Ethiopia",
    images: [
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: "diredawa",
    region: "Dire Dawa",
    name: "Dire Dawa & Eastern Border Branch",
    address: "Kezira District, Dire Dawa",
[12/10/2026 10:56 AM] Augment yourself with AI!! discussion: hours: "Mon - Fri: 8:30 AM - 5:30 PM",
    phone: "+251 25 111 3045",
    services: "Passport Services, Eastern Corridor Border Control, Visa Check",
    description:
      "Strategic eastern branch coordinating railway/road transit documentation and regional citizen passport issuance.",
    mapQuery: "Dire+Dawa+Ethiopia",
    images: [
      "https://images.unsplash.com/photo-1462826303086-329426d1aef5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

// DOM ELEMENTS
const branchesGrid = document.getElementById("branchesGrid");
const regionFilters = document.getElementById("regionFilters");
const mapSelector = document.getElementById("mapSelector");
const googleMapFrame = document.getElementById("googleMapFrame");

// Modal Elements
const branchModal = document.getElementById("branchModal");
const closeModalBtn = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalThumbs = document.getElementById("modalThumbs");
const modalRegion = document.getElementById("modalRegion");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalAddress = document.getElementById("modalAddress");
const modalHours = document.getElementById("modalHours");
const modalPhone = document.getElementById("modalPhone");
const modalServices = document.getElementById("modalServices");
const modalMapBtn = document.getElementById("modalMapBtn");

let selectedBranchForMap = branchesData[0];

// 2. RENDER INTERACTIVE BRANCH CARDS
function renderBranches(filterRegion = "all") {
  branchesGrid.innerHTML = "";

  const filtered =
    filterRegion === "all"
      ? branchesData
      : branchesData.filter((b) => b.region === filterRegion);

  filtered.forEach((branch) => {
    const card = document.createElement("div");
    card.className = "branch-card";
    card.innerHTML = 
      <div class="branch-img-box">
        <img src="${branch.images[0]}" alt="${branch.name}" loading="lazy" />
        <span class="branch-badge">${branch.region}</span>
        <span class="branch-zoom-hint">Click to Inspect Photos</span>
      </div>
      <div class="branch-body">
        <h3>${branch.name}</h3>
        <p>${branch.address}</p>
        <div class="branch-footer">
          <span>🕒 Mon–Fri</span>
          <span>View Details →</span>
        </div>
      </div>
    ;

    card.addEventListener("click", () => openBranchModal(branch));
    branchesGrid.appendChild(card);
  });
}

// 3. OPEN INTERACTIVE IMAGE MODAL FOR A BRANCH
function openBranchModal(branch) {
  selectedBranchForMap = branch;
  modalRegion.textContent = branch.region + " Region";
  modalTitle.textContent = branch.name;
  modalDesc.textContent = branch.description;
  modalAddress.textContent = branch.address;
  modalHours.textContent = branch.hours;
  modalPhone.textContent = branch.phone;
  modalServices.textContent = branch.services;

  // Set primary image & clickable thumbnail gallery
  modalImg.src = branch.images[0];
  modalThumbs.innerHTML = "";

  branch.images.forEach((imgUrl, index) => {
    const thumb = document.createElement("img");
    thumb.src = imgUrl;
    thumb.alt = ${branch.name} photo ${index + 1};
    if (index === 0) thumb.classList.add("active");

    thumb.addEventListener("click", () => {
      modalImg.src = imgUrl;
      modalThumbs.querySelectorAll("img").forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
    });

    modalThumbs.appendChild(thumb);
  });

  branchModal.classList.add("open");
  branchModal.setAttribute("aria-hidden", "false");
}

closeModalBtn.addEventListener("click", () => {
  branchModal.classList.remove("open");
  branchModal.setAttribute("aria-hidden", "true");
});

branchModal.addEventListener("click", (e) => {
  if (e.target === branchModal) {
    branchModal.classList.remove("open");
  }
});
 // Switch Google Map directly from the Modal
modalMapBtn.addEventListener("click", () => {
  branchModal.classList.remove("open");
  updateGoogleMap(selectedBranchForMap);
  document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
});

// 4. REGION FILTER BUTTONS
regionFilters.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;

  regionFilters.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");

  const region = e.target.getAttribute("data-region");
  renderBranches(region);
});

// 5. GOOGLE MAP BRANCH SELECTOR
function renderMapButtons() {
  mapSelector.innerHTML = "";
  branchesData.forEach((branch, idx) => {
    const btn = document.createElement("button");
    btn.className = "map-btn" + (idx === 0 ? " active" : "");
    btn.textContent = branch.region;
    btn.dataset.id = branch.id;

    btn.addEventListener("click", () => updateGoogleMap(branch));
    mapSelector.appendChild(btn);
  });
}

function updateGoogleMap(branch) {
  googleMapFrame.src = https://www.google.com/maps?q=${branch.mapQuery}&output=embed;

  mapSelector.querySelectorAll(".map-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.id === branch.id);
  });
}

// 6. MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("show"));
});

// 7. CONTACT FORM SUBMISSION HANDLER
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const branch = document.getElementById("branchSelect").value;
  const refId = "ICS-" + Math.floor(100000 + Math.random() * 900000);

  formFeedback.textContent = Thank you, ${name}. Your inquiry for ${branch} has been logged (Reference ID: ${refId}).;
  contactForm.reset();
});

// INITIALIZE PAGE
renderBranches("all");
renderMapButtons();