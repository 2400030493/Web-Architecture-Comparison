
"use strict";

/* =====================================
   ARCHITECTURE INFORMATION
===================================== */

const architectures = {

    web1: {

        title: "Web 1.0 Architecture",

        description:
            "Web 1.0 is primarily a read-only web. Users request static pages from a web server and view information provided by the website owner.",

        layers: [

            {
                name: "User / Web Browser",
                description:
                    "Users access websites and request web pages through a browser."
            },

            {
                name: "Internet / HTTP",
                description:
                    "HTTP transfers requests and responses between the browser and web server."
            },

            {
                name: "Web Server",
                description:
                    "Receives browser requests and delivers the requested website files."
            },

            {
                name: "Static HTML / CSS Pages",
                description:
                    "Contains predefined website content and page presentation."
            }

        ],

        components: [

            {
                name: "Web Browser",
                description:
                    "Displays website pages to the user."
            },

            {
                name: "HTTP",
                description:
                    "Transfers requests and responses between the browser and server."
            },

            {
                name: "Web Server",
                description:
                    "Stores and delivers static website files."
            },

            {
                name: "HTML and CSS",
                description:
                    "Define the structure and appearance of web pages."
            }

        ]

    },


    web2: {

        title: "Web 2.0 Architecture",

        description:
            "Web 2.0 supports dynamic websites and user-generated content. Users can create, share, update and interact with information through web applications.",

        layers: [

            {
                name: "Presentation Layer",
                description:
                    "Frontend interface developed using HTML, CSS and JavaScript."
            },

            {
                name: "Application Layer",
                description:
                    "Backend server processes user requests and application business logic."
            },

            {
                name: "API / Communication Layer",
                description:
                    "APIs enable communication between frontend and backend services."
            },

            {
                name: "Database Layer",
                description:
                    "Stores user accounts, posts, comments and application information."
            }

        ],

        components: [

            {
                name: "Frontend",
                description:
                    "Provides interactive interfaces for users."
            },

            {
                name: "Backend Server",
                description:
                    "Processes requests and application business logic."
            },

            {
                name: "APIs",
                description:
                    "Enable communication between different application services."
            },

            {
                name: "Database",
                description:
                    "Stores user information and application content."
            }

        ]

    },


    web3: {

        title: "Web3 Architecture",

        description:
            "Web3 applications use blockchain networks and smart contracts to support decentralized interactions. Users commonly connect through digital wallets and approve transactions.",

        layers: [

            {
                name: "DApp Frontend",
                description:
                    "User interface developed using HTML, CSS and JavaScript."
            },

            {
                name: "Wallet / Signer",
                description:
                    "Manages user accounts and signs authorized transactions."
            },

            {
                name: "Web3 Provider / JSON-RPC",
                description:
                    "Connects the application to blockchain nodes."
            },

            {
                name: "Smart Contract Layer",
                description:
                    "Executes predefined application rules on the blockchain."
            },

            {
                name: "Blockchain Network",
                description:
                    "Distributed nodes maintain and verify blockchain state through consensus."
            },

            {
                name: "IPFS / Off-Chain Storage",
                description:
                    "Stores files and additional application data outside the blockchain."
            }

        ],

        components: [

            {
                name: "DApp Frontend",
                description:
                    "Provides the interface for interacting with decentralized applications."
            },

            {
                name: "Wallet",
                description:
                    "Manages accounts and signs transactions after user approval."
            },

            {
                name: "JSON-RPC Provider",
                description:
                    "Allows applications to communicate with blockchain nodes."
            },

            {
                name: "Smart Contracts",
                description:
                    "Execute application rules through blockchain transactions."
            },

            {
                name: "Blockchain Nodes",
                description:
                    "Maintain and verify the distributed blockchain state."
            },

            {
                name: "IPFS",
                description:
                    "Provides decentralized storage for files and content."
            }

        ]

    }

};


/* =====================================
   DOM ELEMENTS
===================================== */

const cards = document.querySelectorAll(".architecture-card");

const titleElement =
    document.getElementById("architectureTitle");

const descriptionElement =
    document.getElementById("architectureDescription");

const diagramElement =
    document.getElementById("architectureDiagram");

const componentElement =
    document.getElementById("componentContainer");

const statusElement =
    document.getElementById("flowStatus");

const simulateButton =
    document.getElementById("simulateButton");

const resetButton =
    document.getElementById("resetButton");


/* =====================================
   SIMULATION VARIABLES
===================================== */

let selectedType = "web1";

let simulationTimer = null;

let currentLayer = 0;


/* =====================================
   SELECT ARCHITECTURE
===================================== */

function showArchitecture(type) {

    if (!architectures[type]) {
        return;
    }

    stopSimulation();

    selectedType = type;

    const data = architectures[type];


    // Highlight selected card

    cards.forEach(function (card) {

        const isSelected = card.dataset.type === type;

        card.classList.toggle("selected", isSelected);

        card.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });


    // Display title and description

    titleElement.textContent = data.title;

    descriptionElement.textContent = data.description;


    // Display architecture diagram

    displayArchitecture(data.layers);


    // Display architecture components

    displayComponents(data.components);


    // Update status

    statusElement.textContent =
        "Ready to simulate " + data.title + ".";

}


/* =====================================
   DISPLAY ARCHITECTURE DIAGRAM
===================================== */

function displayArchitecture(layers) {

    diagramElement.replaceChildren();


    layers.forEach(function (layer, index) {

        // Create architecture box

        const box = document.createElement("div");

        box.className = "layer";


        // Create layer label

        const label = document.createElement("span");

        label.className = "layer-label";

        label.textContent = "LAYER " + (index + 1);


        // Create layer heading

        const heading = document.createElement("h3");

        heading.textContent = layer.name;


        // Create description

        const paragraph = document.createElement("p");

        paragraph.textContent = layer.description;


        // Add elements to box

        box.appendChild(label);

        box.appendChild(heading);

        box.appendChild(paragraph);


        // Add box to diagram

        diagramElement.appendChild(box);


        // Add connecting arrow

        if (index < layers.length - 1) {

            const arrow = document.createElement("div");

            arrow.className = "arrow";

            arrow.textContent = "↓";

            arrow.setAttribute("aria-hidden", "true");

            diagramElement.appendChild(arrow);

        }

    });

}


/* =====================================
   DISPLAY COMPONENT INFORMATION
===================================== */

function displayComponents(components) {

    componentElement.replaceChildren();


    components.forEach(function (item) {

        // Create component card

        const box = document.createElement("div");

        box.className = "component";


        // Component heading

        const heading = document.createElement("h3");

        heading.textContent = item.name;


        // Component description

        const paragraph = document.createElement("p");

        paragraph.textContent = item.description;


        // Add content to card

        box.appendChild(heading);

        box.appendChild(paragraph);


        // Display card

        componentElement.appendChild(box);

    });

}


/* =====================================
   SIMULATE DATA FLOW
===================================== */

function simulateFlow() {

    // Stop previous simulation

    stopSimulation();


    const layers =
        diagramElement.querySelectorAll(".layer");


    if (layers.length === 0) {

        statusElement.textContent =
            "Please select an architecture.";

        return;

    }


    currentLayer = 0;

    simulateButton.disabled = true;

    statusElement.textContent =
        "Starting data flow simulation...";


    // Highlight layers one by one

    simulationTimer = setInterval(function () {


        // Remove previous highlight

        layers.forEach(function (layer) {

            layer.classList.remove("active");

        });


        // Highlight current layer

        if (currentLayer < layers.length) {

            layers[currentLayer].classList.add("active");


            const layerName =
                architectures[selectedType].layers[currentLayer].name;


            statusElement.textContent =
                "Active Component: " + layerName;


            currentLayer++;

        } else {

            // Complete simulation

            stopSimulation();

            statusElement.textContent =
                "Data flow simulation completed successfully.";

        }

    }, 1200);

}


/* =====================================
   STOP SIMULATION
===================================== */

function stopSimulation() {

    if (simulationTimer !== null) {

        clearInterval(simulationTimer);

        simulationTimer = null;

    }

    simulateButton.disabled = false;

}


/* =====================================
   RESET SIMULATION
===================================== */

function resetFlow() {

    stopSimulation();

    currentLayer = 0;


    const layers =
        diagramElement.querySelectorAll(".layer");


    layers.forEach(function (layer) {

        layer.classList.remove("active");

    });


    statusElement.textContent =
        "Simulation reset. Ready to start again.";

}


/* =====================================
   EVENT LISTENERS
===================================== */

// Architecture card selection

cards.forEach(function (card) {

    card.addEventListener("click", function () {

        showArchitecture(this.dataset.type);

    });

});


// Simulate button

simulateButton.addEventListener("click", simulateFlow);


// Reset button

resetButton.addEventListener("click", resetFlow);


/* =====================================
   INITIALIZE APPLICATION
===================================== */

// Display Web 1.0 when page opens

showArchitecture("web1");
