const equipment = [
    { name: "ESP32", category: "Boards", image: "https://www.berrybase.de/media/35/42/0c/1729432870/ESP32NodeMCUDevelopmentBoard-207302.webp?ts=1750832171", description: "A microcontroller with built-in Wi-Fi and Bluetooth.", applications: "IoT projects, smart home automation, robotics and wireless communication.", buy: "ESP32 development board" },
    { name: "12V DC Motor", category: "Motors", image: "https://commons.wikimedia.org/wiki/Special:FilePath/DC%20Motor.jpg", description: "Converts electrical energy into mechanical energy.", applications: "Robotics, electric vehicles, fans and automation.", buy: "12V DC motor" },
    { name: "Expansion Board", category: "Boards", image: "https://www.arcaelectronica.com/cdn/shop/files/tarjeta-de-expansion-esp32-shield-30p_1200x1200.jpg?v=1720457034", description: "Adds convenient connection points for ESP32 modules.", applications: "Prototyping, IoT projects and circuit development.", buy: "ESP32 expansion board" },
    { name: "Resistor", category: "Components", image: "https://www.nikom.biz/LA00301158071.jpg", description: "Controls the flow of electric current in a circuit.", applications: "Current limiting, voltage division and LED circuits.", buy: "Electronic resistors" },
    { name: "LED", category: "Components", image: "https://static.rapidonline.com/catalogueimages/product/55/93/s55-9351p01wl.jpg", description: "A light-emitting diode that produces light when current flows through it.", applications: "Indicator lights, displays and lighting systems.", buy: "5mm LED" },
    { name: "Breadboard", category: "Components", image: "https://shop.watterott.com/media/image/product/342/lg/breadboard-400-pin.jpg", description: "Build and test circuits without soldering.", applications: "Circuit prototyping, student experiments and testing.", buy: "Solderless breadboard" },
    { name: "Soldering Iron", category: "Tools", image: "https://static.wixstatic.com/media/7eb3c3_354071f9a0f5496f9b3ff5fdbc8b2d9d~mv2.jpg/v1/fill/w_980%2Ch_843%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/7eb3c3_354071f9a0f5496f9b3ff5fdbc8b2d9d~mv2.jpg", description: "Joins electronic components using solder.", applications: "PCB assembly, circuit repair and wire connections.", buy: "Soldering iron" },
    { name: "Diode", category: "Components", image: "https://hubtronics.in/image/cache/catalog/data/1n5822_2-1000x1000-1000x1000.jpg", description: "Allows electric current to flow mainly in one direction.", applications: "Rectifiers, reverse polarity protection and electronic circuits.", buy: "Electronic diode" },
    { name: "7.4V Lithium-Ion Battery", category: "Power", image: "https://www.electronicscomp.com/image/cache/catalog/7.4v-2.6ah-lithium-ion-battery-pack-inbuilt-bms-protection-800x800.jpeg", description: "A rechargeable battery pack that supplies power to electronic devices.", applications: "Robotics, portable electronics and battery-powered projects.", buy: "7.4V lithium ion battery" },
    { name: "Servo Motor", category: "Motors", image: "https://elecsynergy.in/cdn/shop/files/mmsv002_535x_7d6c3696-0110-4781-af7b-1f7c55373def.webp?v=1754546965&width=1024", description: "Provides accurate control of angular position.", applications: "Robotic arms, RC cars and automation systems.", buy: "SG90 servo motor" },
    { name: "Bluetooth Module", category: "Boards", image: "https://dsmonline.in/public/uploads/all/GcBviXFxxZCDx3c5SZN2BzbOUnG6ZGchMsXLokVr.jpg", description: "Enables wireless communication between electronic devices.", applications: "Wireless robotics, mobile-controlled projects and data communication.", buy: "HC05 Bluetooth module" },
    { name: "Ultrasonic Sensor", category: "Sensors", image: "https://images.thingbits.net/eyJidWNrZXQiOiJ0aGluZ2JpdHMtbmV0Iiwia2V5Ijoib2hxNXc0NGsxbGJwM2Iyazl6Zzg0Y3JteDcxMCIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6OTcwLCJoZWlnaHQiOjcyOCwiZml0IjoiY292ZXIifX19", description: "Measures distance using sound waves.", applications: "Obstacle detection, smart parking and robotics.", buy: "HC-SR04 ultrasonic sensor" }
];

const equipmentContainer = document.getElementById("equipmentContainer");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");
const filterButtons = document.querySelectorAll(".filter-chip");
let activeCategory = "all";

function displayEquipment(items) {
    if (!equipmentContainer) return;

    equipmentContainer.replaceChildren();
    if (searchStatus) {
        searchStatus.textContent = `${items.length} ${items.length === 1 ? "item" : "items"} in the collection`;
    }

    if (items.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "no-results";
        emptyMessage.textContent = "No equipment found. Try another search or category.";
        equipmentContainer.appendChild(emptyMessage);
        return;
    }

    items.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "equipment-card";

        const imageWrap = document.createElement("div");
        imageWrap.className = "equipment-image-wrap";
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";
        image.addEventListener("error", () => {
            image.removeAttribute("src");
            image.classList.add("image-unavailable");
            image.alt = `${item.name} image unavailable`;
            imageWrap.style.background = "linear-gradient(135deg, #e8ede8, #d9e3dc)";
        }, { once: true });
        const category = document.createElement("span");
        category.className = "card-category";
        category.textContent = item.category;
        imageWrap.append(image, category);

        const content = document.createElement("div");
        content.className = "card-content";
        const topline = document.createElement("div");
        topline.className = "card-topline";
        const indexLabel = document.createElement("span");
        indexLabel.className = "card-index";
        indexLabel.textContent = `EE / ${String(index + 1).padStart(2, "0")}`;
        topline.appendChild(indexLabel);

        const title = document.createElement("h3");
        title.textContent = item.name;
        const description = document.createElement("p");
        description.textContent = item.description;
        const application = document.createElement("p");
        application.className = "application-line";
        const label = document.createElement("strong");
        label.textContent = "Used for: ";
        application.append(label, document.createTextNode(item.applications));

        const bottom = document.createElement("div");
        bottom.className = "card-bottom";
        const link = document.createElement("a");
        link.className = "buy-btn";
        link.href = `https://www.amazon.in/s?${new URLSearchParams({ k: item.buy })}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `Search Amazon India for ${item.buy}`);
        link.append(document.createTextNode("Find this part"));
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";
        link.appendChild(arrow);
        bottom.appendChild(link);
        content.append(topline, title, description, application, bottom);
        card.append(imageWrap, content);
        equipmentContainer.appendChild(card);
    });
}

function updateEquipment() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const matches = equipment.filter(item => {
        const matchesCategory = activeCategory === "all" || item.category === activeCategory;
        const searchableText = `${item.name} ${item.description} ${item.applications} ${item.category}`.toLowerCase();
        return matchesCategory && searchableText.includes(query);
    });
    displayEquipment(matches);
}

if (searchInput) searchInput.addEventListener("input", updateEquipment);
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category || "all";
        filterButtons.forEach(filter => {
            const isActive = filter === button;
            filter.classList.toggle("active", isActive);
            filter.setAttribute("aria-pressed", String(isActive));
        });
        updateEquipment();
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "/" && searchInput && document.activeElement !== searchInput && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        searchInput.focus();
    }
});

updateEquipment();

const footerContainer = document.getElementById("footer-container");
if (footerContainer) {
    const footer = document.createElement("div");
    footer.className = "footer";
    footer.innerHTML = `
        <div class="footer-main">
            <div>
                <a class="brand footer-brand" href="index.html"><span class="brand-mark" aria-hidden="true">EE</span><span class="brand-name">Engineering <strong>Exploration</strong></span></a>
                <p class="footer-tagline">Understand it. Build with confidence.</p>
            </div>
            <nav class="footer-links" aria-label="Footer navigation"><a href="index.html">Home</a><a href="about.html">About</a><a href="footer.html">Contact</a></nav>
            <a class="footer-email" href="mailto:abinav@gmail.com">abinav@gmail.com ↗</a>
        </div>
        <p class="copyright">© ${new Date().getFullYear()} ENGINEERING EXPLORATION. MADE TO KEEP CURIOSITY IN CIRCUIT.</p>
    `;
    footerContainer.appendChild(footer);
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();
        const subject = encodeURIComponent(`Website enquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.location.href = `mailto:abinav@gmail.com?subject=${subject}&body=${body}`;
    });
}
