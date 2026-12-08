function setupTaskPrompt() {
    const section = document.querySelector("main section");
    if (!section) {
        return;
    }

    const prompt = section.querySelector("output");
    const button = section.querySelector('button[type="button"]');
    const examples = [
        "A weather-ready camera birdhouse for close-up backyard views.",
        "A compact house for a sheltered balcony or small garden.",
        "A clear-view observation box with a side-view camera.",
        "A complete starter kit with mounting hardware and a cleaning brush."
    ];

    if (!prompt || !button) {
        return;
    }

    button.addEventListener("click", () => {
        const current = examples.indexOf(prompt.textContent);
        prompt.textContent = examples[(current + 1) % examples.length];
    });
}

function setupTaskFitCheck() {
    const form = document.querySelector('form[name="task-fit"]');
    if (!form) {
        return;
    }

    const result = form.querySelector("output");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const sameSteps = form.elements.namedItem("same-steps").value;
        const clearResult = form.elements.namedItem("clear-result").value;

        if (sameSteps === "yes" && clearResult === "yes") {
            result.textContent = "Good fit: this location could support a safely mounted camera birdhouse.";
        } else {
            result.textContent = "Plan a safer mounting location with shade and weather protection before choosing a house.";
        }
    });
}

function setupSavingsEstimator() {
    const form = document.querySelector('form[name="savings-estimator"]');
    if (!form) {
        return;
    }

    const result = form.querySelector("output");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) {
            return;
        }

        const birdhousePrice = Number(form.elements.namedItem("birdhouse-price").value);
        const kitPrice = Number(form.elements.namedItem("kit-price").value);
        result.textContent = `Estimated package price: $${birdhousePrice + kitPrice}.`;
    });
}

setupTaskPrompt();
setupTaskFitCheck();
setupSavingsEstimator();
