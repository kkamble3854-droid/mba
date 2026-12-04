
// ============================================
// INDUSTRIAL ENERGY SOLUTIONS DATA
// ============================================

const solutions = [
{
    id: "compressed-air",
    name: "Compressed Air Systems",
    icon: "fa-wind",
    image: "https://seeesb.com/data/1469/uploads/about-img-003.jpg",
    intro: "Compressed air systems supply pressurized air for pneumatic tools, automation, manufacturing and industrial processes.",
    waste: [
        "Air leakage from pipes, joints and connections.",
        "Excessive operating pressure.",
        "Inefficient compressor operation.",
        "Air filters and equipment with poor maintenance."
    ],
    causes: [
        "Undetected leakage in distribution networks.",
        "Incorrect pressure settings.",
        "Compressor running without proper load management."
    ],
    improvements: [
        "Conduct regular compressed air leak detection.",
        "Optimize system pressure.",
        "Assess compressor performance and efficiency.",
        "Improve maintenance and control systems."
    ],
    consultancy: "An energy audit can measure air consumption, assess compressor loading, identify leakage and recommend system improvements.",
    benefits: "Lower compressor electricity consumption, improved pressure stability and reduced maintenance requirements."
},
{
    id: "hvac",
    name: "HVAC Systems – Chillers, AHUs & Cooling Towers",
    icon: "fa-temperature-half",
    image: "https://media.licdn.com/dms/image/v2/C561BAQFq3YOlPOBC4g/company-background_10000/company-background_10000/0/1638864954895/cms_engineering_pty_ltd_cover?e=2147483647&t=omrdOXJVqFsIbAtbUy2kyRpXoCHVCl8e7ILICXZFeDc&v=beta",
    intro: "Industrial HVAC systems control temperature, humidity and airflow using chillers, air handling units and cooling towers.",
    waste: [
        "Inefficient chiller operation.",
        "Poor heat transfer due to fouling.",
        "Excessive cooling and unnecessary airflow.",
        "Inefficient cooling tower operation."
    ],
    causes: [
        "Incorrect chilled water temperature settings.",
        "Blocked filters and dirty heat exchangers.",
        "Poor equipment scheduling and maintenance."
    ],
    improvements: [
        "Conduct HVAC performance audits.",
        "Optimize chiller and cooling tower operation.",
        "Improve airflow and heat transfer.",
        "Maintain filters, coils and heat exchangers."
    ],
    consultancy: "An HVAC audit evaluates cooling performance, electrical consumption, operating conditions and opportunities for system optimization.",
    benefits: "Improved cooling performance, better temperature control and reduced electricity expenses."
},
{
    id: "pumps",
    name: "Pumps and Pumping Systems",
    icon: "fa-water",
    image: "https://www.3s-global.cc/Upfiles/news/2025112740267.webp",
    intro: "Industrial pumps move water, chemicals, oil and other fluids across manufacturing and processing systems.",
    waste: [
        "Oversized pumps operating inefficiently.",
        "Throttling and unnecessary flow.",
        "Leakage in pipes and pump seals.",
        "Inefficient motors and poor pump alignment."
    ],
    causes: [
        "Incorrect pump selection.",
        "Operating away from the best efficiency point.",
        "Improper system pressure and flow requirements."
    ],
    improvements: [
        "Assess pump flow and pressure performance.",
        "Use variable frequency drives where suitable.",
        "Improve motor efficiency and alignment.",
        "Optimize pipework and system operation."
    ],
    consultancy: "Pump assessments compare actual operating conditions with system requirements and identify suitable efficiency improvements.",
    benefits: "Lower pumping energy demand, improved fluid delivery and reduced equipment wear."
},
{
    id: "boiler",
    name: "Boiler and Steam Systems",
    icon: "fa-fire-flame-simple",
    image: "https://frankirounds.com/wp-content/uploads/2020/03/IMG_3952-1-1024x708.jpg",
    intro: "Industrial boilers generate steam used in heating, processing, sterilization and manufacturing applications.",
    waste: [
        "Heat loss through poor insulation.",
        "Steam leakage from pipes and valves.",
        "Inefficient combustion.",
        "Loss of hot condensate and excess blowdown."
    ],
    causes: [
        "Incorrect air-to-fuel ratio.",
        "Damaged steam traps.",
        "Poor insulation and steam distribution."
    ],
    improvements: [
        "Optimize boiler combustion.",
        "Inspect and maintain steam traps.",
        "Improve pipe and valve insulation.",
        "Recover condensate and suitable waste heat."
    ],
    consultancy: "Boiler audits evaluate combustion, steam generation, distribution, blowdown and opportunities for thermal energy recovery.",
    benefits: "Reduced fuel consumption, improved steam performance and better boiler operating efficiency."
},
{
    id: "motors",
    name: "Motor Efficiency Testing",
    icon: "fa-gears",
    image: "https://media.gazetadopovo.com.br/2019/10/23104646/weg2.jpg",
    intro: "Electric motors drive industrial pumps, fans, compressors, conveyors and many other manufacturing machines.",
    waste: [
        "Use of inefficient electric motors.",
        "Motor overloading or underloading.",
        "Poor alignment and mechanical friction.",
        "Improper motor selection."
    ],
    causes: [
        "Incorrect motor sizing.",
        "Operating beyond recommended conditions.",
        "Poor maintenance and electrical supply conditions."
    ],
    improvements: [
        "Conduct on-site motor efficiency testing.",
        "Assess motor loading and operating conditions.",
        "Consider suitable high-efficiency motors.",
        "Improve alignment and preventive maintenance."
    ],
    consultancy: "Motor assessments evaluate electrical input, load, operating conditions and the potential benefits of efficient motor replacement.",
    benefits: "Reduced electricity consumption, improved motor reliability and better equipment performance."
},
{
    id: "heat-exchanger",
    name: "Heat Exchangers & Waste Heat Recovery",
    icon: "fa-temperature-high",
    image: "https://kommunikasjon.ntb.no/data/images/public/17819585/18871185/518d42c3-a594-4f43-876c-77e81937a41c-w_960.jpg",
    intro: "Heat exchangers transfer thermal energy between fluids and are used in industrial heating and cooling processes.",
    waste: [
        "Fouling and scaling on heat transfer surfaces.",
        "Poor thermal performance.",
        "High-temperature waste heat released unused.",
        "Insufficient insulation."
    ],
    causes: [
        "Inadequate cleaning and maintenance.",
        "Poor heat exchanger selection or operation.",
        "Waste heat streams not being utilized."
    ],
    improvements: [
        "Assess heat exchanger thermal performance.",
        "Clean and maintain heat transfer surfaces.",
        "Evaluate waste heat recovery opportunities.",
        "Improve insulation and process integration."
    ],
    consultancy: "A thermal audit evaluates heat input, output, temperature differences and opportunities to reuse available waste heat.",
    benefits: "Reduced heating demand, improved thermal performance and lower fuel requirements."
},
{
    id: "heat-pump",
    name: "Low-Grade Heat Recovery Using Heat Pumps",
    icon: "fa-arrows-spin",
    image: "https://kommunikasjon.ntb.no/data/images/public/17819585/18871185/518d42c3-a594-4f43-876c-77e81937a41c-w_960.jpg",
    intro: "Industrial heat pumps capture low-temperature heat and upgrade it to a more useful temperature for heating applications.",
    waste: [
        "Low-grade heat discharged into the environment.",
        "Unused warm wastewater and exhaust heat.",
        "Dependence on conventional heating sources."
    ],
    causes: [
        "No system for recovering low-temperature heat.",
        "Mismatch between heat source and process demand.",
        "Limited assessment of heat recovery feasibility."
    ],
    improvements: [
        "Identify suitable low-grade heat sources.",
        "Evaluate heat pump temperature requirements.",
        "Assess system performance and operating economics.",
        "Integrate recovered heat into suitable processes."
    ],
    consultancy: "A feasibility assessment examines available waste heat, required delivery temperatures, operating hours and potential heat pump performance.",
    benefits: "Better utilization of waste heat and possible reduction in conventional heating energy demand."
},
{
    id: "power-quality",
    name: "Power Quality Audit and Improvement",
    icon: "fa-plug-circle-bolt",
    image: "https://static.wixstatic.com/media/25a63e_ea51857658e749f9bc406c23a561801c~mv2.jpg/v1/fill/w_612%2Ch_459%2Cal_c/25a63e_ea51857658e749f9bc406c23a561801c~mv2.jpg",
    intro: "Power quality describes the condition of electrical supply and its suitability for reliable industrial equipment operation.",
    waste: [
        "Poor power factor.",
        "Harmonic distortion.",
        "Voltage imbalance and fluctuations.",
        "Overheating of electrical equipment."
    ],
    causes: [
        "Non-linear electrical loads.",
        "Unbalanced phase loading.",
        "Inadequate electrical system maintenance."
    ],
    improvements: [
        "Perform power quality measurements.",
        "Evaluate power factor correction requirements.",
        "Assess harmonics and suitable filtering.",
        "Improve phase balancing and electrical maintenance."
    ],
    consultancy: "An electrical audit examines power factor, voltage, current, harmonics and other parameters to identify suitable corrective measures.",
    benefits: "Improved electrical reliability, reduced avoidable losses and better equipment operating conditions."
},
{
    id: "lighting",
    name: "Lighting Systems & Energy-Efficient LED Lighting",
    icon: "fa-lightbulb",
    image: "https://www.meteorelectrical.com/media/blog/Industrial_Lighting_1__1.jpg",
    intro: "Industrial lighting provides visibility and safe working conditions across production floors, warehouses and offices.",
    waste: [
        "Outdated and inefficient lamps.",
        "Lighting operating in unoccupied areas.",
        "Excessive illumination.",
        "Poor lighting design and distribution."
    ],
    causes: [
        "Lack of lighting control systems.",
        "Incorrect lighting levels.",
        "Unnecessary operation during daylight."
    ],
    improvements: [
        "Conduct industrial lighting audits.",
        "Replace suitable inefficient lamps with LEDs.",
        "Install occupancy sensors where appropriate.",
        "Use daylight effectively and improve lighting controls."
    ],
    consultancy: "A lighting audit assesses illumination levels, electrical consumption, operating hours and opportunities for efficient lighting.",
    benefits: "Lower lighting electricity demand, better illumination and reduced maintenance requirements."
},
{
    id: "dg-sets",
    name: "DG Sets",
    icon: "fa-gas-pump",
    image: "https://seeesb.com/data/1469/uploads/about-img-003.jpg",
    intro: "Diesel generator sets provide backup electricity during grid interruptions and support selected industrial operations.",
    waste: [
        "Operating at unsuitable loading levels.",
        "Poor fuel efficiency.",
        "Inadequate maintenance.",
        "Unnecessary low-load operation."
    ],
    causes: [
        "Incorrect generator sizing.",
        "Poor load management.",
        "Dirty filters and improper engine maintenance."
    ],
    improvements: [
        "Conduct DG set performance audits.",
        "Assess specific fuel consumption.",
        "Optimize generator loading where practical.",
        "Follow preventive maintenance schedules."
    ],
    consultancy: "A DG audit reviews fuel consumption, electrical output, loading, engine condition and operating records.",
    benefits: "Improved fuel utilization, better backup reliability and reduced generator operating costs."
},
{
    id: "water-audit",
    name: "Water Audit & Water Treatment Solutions",
    icon: "fa-faucet-drip",
    image: "https://www.cityofpierre.org/ImageRepository/Document?documentID=4069",
    intro: "Industrial water management includes water sourcing, distribution, treatment, reuse and wastewater management.",
    waste: [
        "Leakage from pipes and valves.",
        "Excessive water consumption.",
        "Inefficient pumping and treatment.",
        "Limited water recycling and reuse."
    ],
    causes: [
        "Lack of water metering and monitoring.",
        "Poor pipeline maintenance.",
        "Incorrect treatment system operation."
    ],
    improvements: [
        "Conduct a water balance and water audit.",
        "Detect and repair leaks.",
        "Improve pumping and treatment efficiency.",
        "Evaluate recycling and reuse opportunities."
    ],
    consultancy: "Water audits assess water inflows, consumption, losses, treatment performance and opportunities for efficient reuse.",
    benefits: "Reduced water wastage, improved treatment performance and lower water-related energy expenses."
},
{
    id: "electrical-safety",
    name: "Electrical Safety Audit",
    icon: "fa-shield-halved",
    image: "https://static.wixstatic.com/media/25a63e_ea51857658e749f9bc406c23a561801c~mv2.jpg/v1/fill/w_612%2Ch_459%2Cal_c/25a63e_ea51857658e749f9bc406c23a561801c~mv2.jpg",
    intro: "Electrical safety audits assess industrial electrical installations to identify unsafe conditions and equipment risks.",
    waste: [
        "Loose electrical connections.",
        "Overheated electrical panels.",
        "Overloaded circuits.",
        "Poorly maintained electrical equipment."
    ],
    causes: [
        "Inadequate preventive maintenance.",
        "Incorrect circuit loading.",
        "Loose terminations and ageing equipment."
    ],
    improvements: [
        "Conduct electrical installation inspections.",
        "Use thermography to identify abnormal heating.",
        "Assess circuit loading and connections.",
        "Implement corrective maintenance actions."
    ],
    consultancy: "A safety audit examines panels, distribution systems, earthing, protective devices and thermal conditions through suitable inspection methods.",
    benefits: "Improved electrical safety, reduced equipment failure risks and more reliable industrial operations."
}
];

// ============================================
// GENERATE SOLUTION CARDS
// ============================================

const solutionsGrid = document.getElementById("solutionsGrid");

solutions.forEach((item, index) => {

    const card = document.createElement("article");
    card.className = "solution-card reveal";
    card.id = item.id;

    card.innerHTML = `
        <div class="solution-image">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <span class="solution-number">${String(index + 1).padStart(2, "0")}</span>
        </div>

        <div class="solution-body">
            <div class="solution-icon">
                <i class="fa-solid ${item.icon}"></i>
            </div>

            <h3>${item.name}</h3>
            <p>${item.intro}</p>

            <button class="learn-btn" data-id="${item.id}">
                Learn More <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `;

    solutionsGrid.appendChild(card);
});

// ============================================
// ENERGY EXPLORER
// ============================================

const explorerOptions = document.getElementById("explorerOptions");
const explorerDetails = document.getElementById("explorerDetails");

solutions.forEach(item => {

    const button = document.createElement("button");
    button.className = "explorer-option";
    button.dataset.id = item.id;

    button.innerHTML = `
        <i class="fa-solid ${item.icon}"></i>
        ${item.name}
    `;

    explorerOptions.appendChild(button);
});

function showExplorer(id) {

    const item = solutions.find(solution => solution.id === id);

    if (!item) return;

    document.querySelectorAll(".explorer-option").forEach(button => {
        button.classList.toggle("active", button.dataset.id === id);
    });

    explorerDetails.innerHTML = `
        <span class="section-label">ENERGY LOSS ANALYSIS</span>

        <h3>${item.name}</h3>

        <p>${item.intro}</p>

        <div class="explorer-info-grid">

            <div class="explorer-info">
                <h4><i class="fa-solid fa-triangle-exclamation"></i> Where Does Energy Get Wasted?</h4>
                <ul>
                    ${item.waste.map(point => `<li>${point}</li>`).join("")}
                </ul>
            </div>

            <div class="explorer-info">
                <h4><i class="fa-solid fa-magnifying-glass"></i> Possible Causes</h4>
                <ul>
                    ${item.causes.map(point => `<li>${point}</li>`).join("")}
                </ul>
            </div>

            <div class="explorer-info">
                <h4><i class="fa-solid fa-lightbulb"></i> Recommended Improvements</h4>
                <ul>
                    ${item.improvements.map(point => `<li>${point}</li>`).join("")}
                </ul>
            </div>

            <div class="explorer-info">
                <h4><i class="fa-solid fa-chart-line"></i> Business Benefits</h4>
                <p>${item.benefits}</p>
            </div>

        </div>

        <div class="audit-tip">
            <strong><i class="fa-solid fa-clipboard-check"></i> How AAC Consultancy Helps:</strong>
            ${item.consultancy}
        </div>

        <a href="#contact" class="btn btn-primary" style="margin-top:20px">
            Request an Audit <i class="fa-solid fa-arrow-right"></i>
        </a>
    `;
}

// Explorer selection
explorerOptions.addEventListener("click", event => {

    const button = event.target.closest(".explorer-option");

    if (!button) return;

    showExplorer(button.dataset.id);
});

// Learn more buttons
solutionsGrid.addEventListener("click", event => {

    const button = event.target.closest(".learn-btn");

    if (!button) return;

    showExplorer(button.dataset.id);

    document.getElementById("explorer").scrollIntoView({
        behavior: "smooth"
    });
});

// ============================================
// MOBILE NAVIGATION
// ============================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const dropdown = document.querySelector(".dropdown");

menuToggle.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", event => {

        if (link.classList.contains("dropdown-toggle") &&
            window.innerWidth <= 850) {

            event.preventDefault();
            dropdown.classList.toggle("open");
            return;
        }

        navbar.classList.remove("open");
        dropdown.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// Close mobile menu when a machinery item is selected
document.querySelectorAll(".dropdown-menu a").forEach(link => {

    link.addEventListener("click", () => {
        navbar.classList.remove("open");
        dropdown.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// ============================================
// ENERGY SAVINGS CALCULATOR
// ============================================

const unitsInput = document.getElementById("units");
const rateInput = document.getElementById("rate");
const savingInput = document.getElementById("savingPercent");
const percentValue = document.getElementById("percentValue");
const calculateBtn = document.getElementById("calculateBtn");
const calculatorResults = document.getElementById("calculatorResults");

savingInput.addEventListener("input", () => {
    percentValue.textContent = savingInput.value + "%";
});

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);
}

calculateBtn.addEventListener("click", () => {

    const units = Number(unitsInput.value);
    const rate = Number(rateInput.value);
    const percentage = Number(savingInput.value);

    if (
        unitsInput.value.trim() === "" ||
        rateInput.value.trim() === "" ||
        !Number.isFinite(units) ||
        !Number.isFinite(rate) ||
        units <= 0 ||
        rate <= 0
    ) {

        calculatorResults.innerHTML = `
            <p style="color:#bd3434">
                Please enter valid monthly consumption and electricity cost.
            </p>
        `;

        return;
    }

    const monthlyBill = units * rate;
    const monthlyEnergySaving = units * percentage / 100;
    const monthlyMoneySaving = monthlyBill * percentage / 100;
    const annualMoneySaving = monthlyMoneySaving * 12;

    calculatorResults.innerHTML = `
        <strong style="color:#075038">
            <i class="fa-solid fa-circle-check"></i>
            Your Estimated Savings
        </strong>

        <div class="results-grid">

            <div class="result-box">
                <small>Current Monthly Bill</small>
                <strong>${formatCurrency(monthlyBill)}</strong>
            </div>

            <div class="result-box">
                <small>Estimated Monthly Saving</small>
                <strong>${formatCurrency(monthlyMoneySaving)}</strong>
            </div>

            <div class="result-box">
                <small>Estimated Annual Saving</small>
                <strong>${formatCurrency(annualMoneySaving)}</strong>
            </div>

            <div class="result-box">
                <small>Energy Saved Per Month</small>
                <strong>${Math.round(monthlyEnergySaving).toLocaleString("en-IN")} kWh</strong>
            </div>

        </div>

        <p style="font-size:10px;margin-top:12px">
            Estimate based on ${percentage}% assumed savings.
            Actual savings depend on audit findings and operating conditions.
        </p>
    `;
});

// ============================================
// CONTACT FORM VALIDATION
// ============================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formMessage.className = "form-message success";

    formMessage.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        Form validated successfully! This is a demo website;
        your enquiry has not been sent. Connect a form service
        to receive actual enquiries.
    `;

    contactForm.reset();
});

// ============================================
// PRELOADER
// ============================================

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 500);
});

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

function observeRevealElements() {

    document.querySelectorAll(
        ".solution-card, .process-card, .about-content, .about-image-wrap, .benefits-content, .benefits-image, .calculator-card, .contact-form-card, .contact-info"
    ).forEach(element => {

        if (!element.classList.contains("reveal")) {
            element.classList.add("reveal");
        }

        revealObserver.observe(element);
    });
}

observeRevealElements();

// Observe cards generated dynamically
const cardObserver = new MutationObserver(() => {
    observeRevealElements();
});

cardObserver.observe(solutionsGrid, {
    childList: true
});

// ============================================
// BACK TO TOP + HEADER SCROLL
// ============================================

const backToTop = document.getElementById("backToTop");
const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

    header.style.boxShadow = window.scrollY > 50
        ? "0 5px 25px rgba(0,0,0,.09)"
        : "0 3px 20px rgba(0,0,0,.045)";
});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ============================================
// DYNAMIC COPYRIGHT YEAR
// ============================================

document.getElementById("year").textContent = new Date().getFullYear();

// ============================================
// NAVIGATION ACTIVE SECTION
// ============================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(
    '.navbar > a.nav-link:not(.nav-cta)'
);

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

// ============================================
// END OF AAC ENERGY CONSULTANTS WEBSITE
// ============================================
