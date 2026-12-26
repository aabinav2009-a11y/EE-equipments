
const equipment = [

    {
        name: "ESP32",
        image: "https://www.berrybase.de/media/35/42/0c/1729432870/ESP32NodeMCUDevelopmentBoard-207302.webp?ts=1750832171",
        description: "ESP32 is a microcontroller with built-in Wi-Fi and Bluetooth.",
        applications: "IoT projects, smart home automation, robotics and wireless communication.",
        buy: "ESP32 development board"
    },

    {
        name: "12V DC Motor",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/DC%20Motor.jpg",
        description: "A DC motor converts electrical energy into mechanical energy.",
        applications: "Robotics, electric vehicles, fans and automation.",
        buy: "12V DC motor"
    },

    {
        name: "Expansion Board",
        image: "https://www.arcaelectronica.com/cdn/shop/files/tarjeta-de-expansion-esp32-shield-30p_1200x1200.jpg?v=1720457034",
        description: "An expansion board provides additional connection points for ESP32 modules.",
        applications: "Prototyping, IoT projects and electronic circuit development.",
        buy: "ESP32 expansion board"
    },

    {
        name: "Resistor",
        image: "https://www.nikom.biz/LA00301158071.jpg",
        description: "A resistor controls the flow of electric current in a circuit.",
        applications: "Current limiting, voltage division and LED circuits.",
        buy: "Electronic resistors"
    },

    {
        name: "LED",
        image: "https://static.rapidonline.com/catalogueimages/product/55/93/s55-9351p01wl.jpg",
        description: "LED stands for Light Emitting Diode. It produces light when current flows through it.",
        applications: "Indicator lights, displays and lighting systems.",
        buy: "5mm LED"
    },

    {
        name: "Breadboard",
        image: "https://shop.watterott.com/media/image/product/342/lg/breadboard-400-pin.jpg",
        description: "A breadboard is used to build and test circuits without soldering.",
        applications: "Circuit prototyping, student experiments and testing.",
        buy: "Solderless breadboard"
    },

    {
        name: "Soldering Iron",
        image: "https://static.wixstatic.com/media/7eb3c3_354071f9a0f5496f9b3ff5fdbc8b2d9d~mv2.jpg/v1/fill/w_980%2Ch_843%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/7eb3c3_354071f9a0f5496f9b3ff5fdbc8b2d9d~mv2.jpg",
        description: "A soldering iron is a tool used to join electronic components using solder.",
        applications: "PCB assembly, circuit repair and wire connections.",
        buy: "Soldering iron"
    },

    {
        name: "Diode",
        image: "https://hubtronics.in/image/cache/catalog/data/1n5822_2-1000x1000-1000x1000.jpg",
        description: "A diode allows electric current to flow mainly in one direction.",
        applications: "Rectifiers, reverse polarity protection and electronic circuits.",
        buy: "Electronic diode"
    },

    {
        name: "7.4V Lithium-Ion Battery",
        image: "https://www.electronicscomp.com/image/cache/catalog/7.4v-2.6ah-lithium-ion-battery-pack-inbuilt-bms-protection-800x800.jpeg",
        description: "A rechargeable 7.4V lithium-ion battery pack supplies power to electronic devices.",
        applications: "Robotics, portable electronics and battery-powered projects.",
        buy: "7.4V lithium ion battery"
    },

    {
        name: "Servo Motor",
        image: "https://elecsynergy.in/cdn/shop/files/mmsv002_535x_7d6c3696-0110-4781-af7b-1f7c55373def.webp?v=1754546965&width=1024",
        description: "A servo motor provides accurate control of angular position.",
        applications: "Robotic arms, RC cars and automation systems.",
        buy: "SG90 servo motor"
    },

    {
        name: "Bluetooth Module",
        image: "https://dsmonline.in/public/uploads/all/GcBviXFxxZCDx3c5SZN2BzbOUnG6ZGchMsXLokVr.jpg",
        description: "A Bluetooth module enables wireless communication between electronic devices.",
        applications: "Wireless robotics, mobile-controlled projects and data communication.",
        buy: "HC05 Bluetooth module"
    },

    {
        name: "Ultrasonic Sensor",
        image: "https://images.thingbits.net/eyJidWNrZXQiOiJ0aGluZ2JpdHMtbmV0Iiwia2V5Ijoib2hxNXc0NGsxbGJwM2Iyazl6Zzg0Y3JteDcxMCIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6OTcwLCJoZWlnaHQiOjcyOCwiZml0IjoiY292ZXIifX19",
        description: "An ultrasonic sensor measures distance using sound waves.",
        applications: "Obstacle detection, smart parking and robotics.",
        buy: "HC-SR04 ultrasonic sensor"
    }

];


// =====================================
// DISPLAY EQUIPMENT
// =====================================

const equipmentContainer =
    document.getElementById("equipmentContainer");

function displayEquipment(items) {

    if (!equipmentContainer) return;

    equipmentContainer.innerHTML = "";

    if (items.length === 0) {
        equipmentContainer.innerHTML =
            '<p class="no-results">No equipment found.</p>';
        return;
    }

    items.forEach(item => {

        const buyURL =
            "https://www.amazon.in/s?k=" +
            encodeURIComponent(item.buy);

        const card = document.createElement("div");

        card.className = "equipment-card";

        card.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                loading="lazy"
                onerror="this.onerror=null; this.src='https://placehold.co/600x400/10243a/ffffff?text=Image+Unavailable';"
            >

            <div class="card-content">

                <h3>${item.name}</h3>

                <p>
                    <strong>Description:</strong><br>
                    ${item.description}
                </p>

                <p>
                    <strong>Applications:</strong><br>
                    ${item.applications}
                </p>

                <a
                    href="${buyURL}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="buy-btn"
                >
                    Buy Now
                </a>

            </div>
        `;

        equipmentContainer.appendChild(card);

    });

}


// =====================================
// SEARCH EQUIPMENT
// =====================================

const searchInput =
    document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText =
            this.value.toLowerCase().trim();

        const filteredEquipment = equipment.filter(item => {

            return (
                item.name.toLowerCase().includes(searchText) ||
                item.description.toLowerCase().includes(searchText) ||
                item.applications.toLowerCase().includes(searchText)
            );

        });

        displayEquipment(filteredEquipment);

    });

}


// =====================================
// INITIAL DISPLAY
// =====================================

displayEquipment(equipment);


// =====================================
// FOOTER
// =====================================

const footerContainer =
    document.getElementById("footer-container");

if (footerContainer) {

    footerContainer.innerHTML = `

        <div class="footer">

            <h2>ENGINEERING EXPLORATION</h2>

            <p>Explore | Learn | Innovate</p>

            <div class="footer-links">

                <a href="index.html">Home</a>

                <a href="about.html">About</a>

                <a href="contact.html">Contact</a>

            </div>

            <p>
                Gmail:
                <a href="mailto:abinav@gmail.com">
                    abinav@gmail.com
                </a>
            </p>

            <p>Created by Abinav</p>

            <div class="copyright">

                <p>
                    © ${new Date().getFullYear()}
                    ENGINEERING EXPLORATION.
                    All Rights Reserved.
                </p>

            </div>

        </div>

    `;

}


// =====================================
// CONTACT FORM
// =====================================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("visitorName").value.trim();

        const email =
            document.getElementById("visitorEmail").value.trim();

        const message =
            document.getElementById("visitorMessage").value.trim();

        const subject = encodeURIComponent(
            "Website Enquiry from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:abinav@gmail.com?subject=" +
            subject + "&body=" + body;

    });

}
