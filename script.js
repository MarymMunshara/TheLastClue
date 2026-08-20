const game = {

    started: false,

    cluesFound: [],

    suspectsInvestigated: [],

    attempts: 5,

    progress: 0,

    selectedSuspect: null,

    selectedAccusation: null,

    timelineUnlocked: false,

    interrogationAnswered: {},

    gameOver: false

};


const suspects = [

    {
        id: "margaret",

        name: "Margaret Vale",

        role: "MUSEUM DIRECTOR",

        initial: "M",

        description:
            "The museum director. She had administrative access to every restricted room.",

        detail:
            "Margaret claims she was in her private office reviewing financial reports when the blackout happened.",

        alibi:
            "She says she never left her office between 11:30 PM and midnight.",

        secret:
            "Her office computer was used at 11:52 PM.",

        suspicious:
            "She recently discovered the museum was facing a large financial deficit.",

        question: "Why was your computer active at 11:52 PM?",

        answer:
            "Margaret admits she remotely checked the museum's security dashboard after hearing an alarm.",

        answer2:
            "She insists she never entered the restricted gallery.",

        evidenceHint:
            "Her computer activity becomes important when the security logs are examined."
    },

    {
        id: "daniel",

        name: "Daniel Cross",

        role: "HEAD OF SECURITY",

        initial: "D",

        description:
            "Head of security. He controls the museum's surveillance and access systems.",

        detail:
            "Daniel claims he was checking the backup generator during the blackout.",

        alibi:
            "He says the generator room kept him away from the gallery.",

        secret:
            "His security keycard was used inside the restricted wing at 11:46 PM.",

        suspicious:
            "He knew exactly how long the security backup would take to restart.",

        question: "Why was your keycard used at 11:46 PM?",

        answer:
            "Daniel says he had given his spare security card to a technician earlier that evening.",

        answer2:
            "However, he cannot explain why the card was used six minutes before the blackout.",

        evidenceHint:
            "The keycard record is one of the most important pieces of evidence."
    },

    {
        id: "elena",

        name: "Elena Hart",

        role: "CURATOR",

        initial: "E",

        description:
            "The crown's curator. She knows the artifact's display system better than anyone.",

        detail:
            "Elena claims she was cataloguing paintings in Gallery B.",

        alibi:
            "She says another employee saw her working there shortly before midnight.",

        secret:
            "She knew the display case's emergency release mechanism.",

        suspicious:
            "Her gloves were found near the restricted corridor.",

        question: "Why were your gloves found near the restricted corridor?",

        answer:
            "Elena says she had handled the crown earlier that evening during a routine inspection.",

        answer2:
            "The gloves contain no trace of the crown's display-case glass."
    },

    {
        id: "victor",

        name: "Victor Reed",

        role: "NIGHT TECHNICIAN",

        initial: "V",

        description:
            "A technician responsible for maintaining the museum's electrical systems.",

        detail:
            "Victor claims he was repairing a faulty circuit in the basement.",

        alibi:
            "He says the basement camera recorded him working alone.",

        secret:
            "The basement camera stopped recording two minutes before the main security blackout.",

        suspicious:
            "He had recently requested access to the museum's old wiring plans.",

        question: "Why did the basement camera stop recording first?",

        answer:
            "Victor claims the camera had been malfunctioning for days.",

        answer2:
            "The maintenance system, however, shows the camera was manually disabled."
    }

];


const evidence = [

    {
        id: "keycard",

        number: "E-01",

        symbol: "🔑",

        title: "Security Keycard",

        description:
            "A restricted-wing keycard was recorded at 11:46 PM.",

        unlock: true
    },

    {
        id: "glove",

        number: "E-02",

        symbol: "🧤",

        title: "Black Glove",

        description:
            "A black glove was found near the restricted corridor.",

        unlock: true
    },

    {
        id: "camera",

        number: "E-03",

        symbol: "📹",

        title: "Camera Failure",

        description:
            "The basement camera stopped recording at 11:45 PM.",

        unlock: true
    },

    {
        id: "glass",

        number: "E-04",

        symbol: "🔬",

        title: "Display Glass",

        description:
            "No fingerprints were found on the broken inner display panel.",

        unlock: true
    },

    {
        id: "computer",

        number: "E-05",

        symbol: "💻",

        title: "Office Computer",

        description:
            "Margaret's computer accessed the security dashboard at 11:52 PM.",

        unlock: true
    },

    {
        id: "wire",

        number: "E-06",

        symbol: "🔌",

        title: "Cut Wire",

        description:
            "A maintenance wire near the security control room had been deliberately disconnected.",

        unlock: true
    },

    {
        id: "access",

        number: "E-07",

        symbol: "📋",

        title: "Access Log",

        description:
            "Daniel's spare keycard was issued to a technician earlier that night.",

        unlock: false
    },

    {
        id: "blueprint",

        number: "E-08",

        symbol: "📐",

        title: "Old Wiring Blueprint",

        description:
            "The blueprint reveals a hidden service route connecting the basement to the security wing.",

        unlock: false
    },

    {
        id: "fiber",

        number: "E-09",

        symbol: "🧵",

        title: "Red Fiber",

        description:
            "A tiny red fiber was found caught on the emergency release mechanism.",

        unlock: false
    },

    {
        id: "maintenance",

        number: "E-10",

        symbol: "🛠",

        title: "Maintenance Record",

        description:
            "The security camera was manually disabled, not accidentally damaged.",

        unlock: false
    },

    {
        id: "footprint",

        number: "E-11",

        symbol: "👞",

        title: "Wet Footprint",

        description:
            "A wet shoe print leads from the basement service corridor toward the security wing.",

        unlock: false
    },

    {
        id: "masterkey",

        number: "E-12",

        symbol: "🗝",

        title: "Master Access Record",

        description:
            "The museum's master access system was overridden using a technician-level credential.",

        unlock: false
    }

];


const timeline = [

    {
        time: "11:30 PM",
        title: "Museum begins closing procedures",
        text:
            "Staff members begin moving toward their assigned areas."
    },

    {
        time: "11:43 PM",
        title: "Victor enters basement",
        text:
            "Maintenance records place Victor inside the electrical section."
    },

    {
        time: "11:45 PM",
        title: "Basement camera stops",
        text:
            "The basement camera is manually disabled."
    },

    {
        time: "11:46 PM",
        title: "Restricted keycard used",
        text:
            "A security keycard assigned to Daniel's spare card is used."
    },

    {
        time: "11:47 PM",
        title: "Main security blackout",
        text:
            "The museum's surveillance system goes offline."
    },

    {
        time: "11:52 PM",
        title: "Director's computer connects",
        text:
            "Margaret's office computer accesses the security dashboard."
    },

    {
        time: "11:55 PM",
        title: "Unknown movement detected",
        text:
            "Motion sensors register movement near the service corridor."
    },

    {
        time: "12:00 AM",
        title: "Security returns",
        text:
            "The system comes back online. The crown is missing."
    }

];


function startInvestigation() {

    game.started = true;

    document.querySelector(".hero").classList.add("hidden");

    document.getElementById("dashboard").classList.remove("hidden");

    renderSuspects();

    renderEvidence();

    renderInterrogation();

    renderAccusation();

    updateStats();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function showSection(sectionId, button) {

    document.querySelectorAll(".tab-content")
        .forEach(section => {
            section.classList.remove("active-content");
        });

    document.getElementById(sectionId)
        .classList.add("active-content");


    document.querySelectorAll(".tab")
        .forEach(tab => {
            tab.classList.remove("active");
        });

    button.classList.add("active");
}


function renderSuspects() {

    const grid = document.getElementById("suspectsGrid");

    grid.innerHTML = "";

    suspects.forEach(suspect => {

        const investigated =
            game.suspectsInvestigated.includes(suspect.id);

        const card = document.createElement("article");

        card.className = "suspect-card";

        card.innerHTML = `

            ${
                investigated
                ? `<span class="investigated-badge">✓ INVESTIGATED</span>`
                : ""
            }

            <div class="suspect-avatar">
                ${suspect.initial}
            </div>

            <div>

                <h3>${suspect.name}</h3>

                <div class="suspect-role">
                    ${suspect.role}
                </div>

                <p>
                    ${suspect.description}
                </p>

                <button
                    class="investigate-btn"
                    onclick="investigateSuspect('${suspect.id}')"
                >
                    ${investigated ? "REVIEW FILE" : "INVESTIGATE"}
                </button>

            </div>

        `;

        grid.appendChild(card);

    });

}


function investigateSuspect(id) {

    const suspect = suspects.find(s => s.id === id);

    if (!game.suspectsInvestigated.includes(id)) {

        game.suspectsInvestigated.push(id);

        increaseProgress(5);

        unlockEvidence(id);
    }


    openModal(`

        <span class="eyebrow">PERSON OF INTEREST</span>

        <h2>${suspect.name}</h2>

        <div class="modal-detail">

            <strong>POSITION</strong>

            <p>${suspect.role}</p>

        </div>

        <h3>Statement</h3>

        <p>${suspect.detail}</p>

        <div class="modal-detail">

            <strong>ALIBI</strong>

            <p>${suspect.alibi}</p>

        </div>

        <h3>Suspicious Detail</h3>

        <p>${suspect.suspicious}</p>

        <div class="modal-detail">

            <strong>INVESTIGATOR NOTE</strong>

            <p>${suspect.evidenceHint}</p>

        </div>

    `);


    renderSuspects();

    updateStats();

}


function renderEvidence() {

    const grid = document.getElementById("evidenceGrid");

    grid.innerHTML = "";

    evidence.forEach(item => {

        const isCollected =
            game.cluesFound.includes(item.id);

        const isLocked =
            !item.unlock &&
            !isEvidenceUnlocked(item.id);


        const card = document.createElement("article");

        card.className =
            `evidence-card
            ${isLocked ? "locked" : ""}
            ${isCollected ? "collected" : ""}`;


        if (isLocked) {

            card.innerHTML = `

                <span class="evidence-number">
                    ${item.number}
                </span>

                <div class="evidence-symbol">
                    🔒
                </div>

                <h3>LOCKED EVIDENCE</h3>

                <p>
                    Investigate more suspects or discover
                    connected evidence to unlock this item.
                </p>

                <button class="collect-btn" disabled>
                    LOCKED
                </button>

            `;

        } else {

            card.innerHTML = `

                <span class="evidence-number">
                    ${item.number}
                </span>

                <div class="evidence-symbol">
                    ${item.symbol}
                </div>

                <h3>${item.title}</h3>

                <p>${item.description}</p>

                <button
                    class="collect-btn"
                    onclick="collectEvidence('${item.id}')"
                >
                    ${
                        isCollected
                        ? "✓ COLLECTED"
                        : "COLLECT EVIDENCE"
                    }
                </button>

            `;

        }

        grid.appendChild(card);

    });

}


function isEvidenceUnlocked(id) {

    if ([
        "access",
        "blueprint",
        "maintenance"
    ].includes(id)) {

        return game.suspectsInvestigated.includes("daniel") ||
               game.suspectsInvestigated.includes("victor");

    }


    if (id === "fiber") {

        return game.cluesFound.includes("glove") ||
               game.suspectsInvestigated.includes("elena");

    }


    if (id === "footprint") {

        return game.cluesFound.includes("camera");

    }


    if (id === "masterkey") {

        return game.cluesFound.includes("access") &&
               game.cluesFound.includes("maintenance");

    }


    return true;
}


function unlockEvidence(suspectId) {

    if (suspectId === "daniel") {

        setTimeout(() => {

            showNotification(
                "NEW EVIDENCE UNLOCKED",
                "Access Log and Maintenance Record are now available."
            );

            renderEvidence();

        }, 400);

    }


    if (suspectId === "victor") {

        setTimeout(() => {

            showNotification(
                "NEW EVIDENCE UNLOCKED",
                "Old Wiring Blueprint is now available."
            );

            renderEvidence();

        }, 400);

    }


    if (suspectId === "elena") {

        setTimeout(() => {

            showNotification(
                "NEW EVIDENCE UNLOCKED",
                "Red Fiber can now be examined."
            );

            renderEvidence();

        }, 400);

    }

}


function collectEvidence(id) {

    if (game.cluesFound.includes(id)) {

        showNotification(
            "ALREADY COLLECTED",
            "This evidence is already on your investigation board."
        );

        return;
    }


    if (!isEvidenceUnlocked(id)) {

        showNotification(
            "EVIDENCE LOCKED",
            "Find more connections before collecting this evidence."
        );

        return;
    }


    game.cluesFound.push(id);

    increaseProgress(5);

    renderEvidence();

    updateStats();


    const item = evidence.find(e => e.id === id);


    showNotification(
        "EVIDENCE COLLECTED",
        `${item.title} has been added to your evidence board.`
    );


    checkEvidenceConnections();

}


function checkEvidenceConnections() {

    const count = game.cluesFound.length;


    if (
        game.cluesFound.includes("access") &&
        game.cluesFound.includes("maintenance")
    ) {

        if (!game.cluesFound.includes("masterkey")) {

            setTimeout(() => {

                showNotification(
                    "CONNECTION FOUND",
                    "The access records reveal a master credential override."
                );

                renderEvidence();

            }, 700);

        }

    }


    if (
        game.cluesFound.includes("camera") &&
        game.cluesFound.includes("footprint")
    ) {

        showNotification(
            "TIMELINE CONNECTION",
            "The basement movement may connect to the security blackout."
        );

    }


    if (count >= 6) {

        showNotification(
            "INVESTIGATION DEEPENING",
            "You have enough evidence to begin forming a theory."
        );

    }

}


function revealTimeline() {

    game.timelineUnlocked = true;

    const container =
        document.getElementById("timelineContent");

    container.innerHTML = "";

    timeline.forEach(item => {

        const div = document.createElement("div");

        div.className = "timeline-item";

        div.innerHTML = `

            <div class="timeline-time">
                ${item.time}
            </div>

            <h3>${item.title}</h3>

            <p>${item.text}</p>

        `;

        container.appendChild(div);

    });


    increaseProgress(5);

}


function renderInterrogation() {

    const container =
        document.getElementById("interrogationSuspects");

    container.innerHTML = "";

    suspects.forEach(suspect => {

        const button = document.createElement("button");

        button.className = "interrogate-select";

        button.innerHTML = `

            <strong>${suspect.name}</strong>

            <span>${suspect.role}</span>

        `;

        button.onclick = () =>
            selectInterrogation(suspect.id, button);

        container.appendChild(button);

    });

}


function selectInterrogation(id, button) {

    const suspect =
        suspects.find(s => s.id === id);


    document.querySelectorAll(".interrogate-select")
        .forEach(btn => {
            btn.classList.remove("selected");
        });

    button.classList.add("selected");


    game.selectedSuspect = id;


    document
        .getElementById("interrogationWelcome")
        .classList.add("hidden");

    document
        .getElementById("questionArea")
        .classList.remove("hidden");


    document.getElementById("questionText")
        .textContent = suspect.question;


    const options =
        document.getElementById("questionOptions");

    options.innerHTML = "";


    const answers = [
        suspect.answer,
        suspect.answer2,
        "I refuse to answer without a lawyer."
    ];


    answers.forEach((answer, index) => {

        const btn =
            document.createElement("button");

        btn.className = "question-option";

        btn.textContent = answer;

        btn.onclick = () =>
            answerQuestion(suspect.id, index);

        options.appendChild(btn);

    });


    document.getElementById("answerResult").innerHTML = "";

}


function answerQuestion(id, answerIndex) {

    const suspect =
        suspects.find(s => s.id === id);


    const key = `${id}-${answerIndex}`;


    if (game.interrogationAnswered[key]) {

        return;

    }


    game.interrogationAnswered[key] = true;


    const result =
        document.getElementById("answerResult");


    if (answerIndex === 0) {

        result.innerHTML = `

            <strong style="color:#5eaf7b">
                RESPONSE RECORDED
            </strong>

            <p>
                ${suspect.answer}
            </p>

        `;

        increaseProgress(3);

    } else if (answerIndex === 1) {

        result.innerHTML = `

            <strong style="color:#c6a15b">
                INTERESTING
            </strong>

            <p>
                ${suspect.answer2}
            </p>

        `;

        increaseProgress(2);

    } else {

        result.innerHTML = `

            <strong style="color:#e15b5b">
                SUSPICIOUS RESPONSE
            </strong>

            <p>
                The refusal itself may be worth investigating.
            </p>

        `;

        decreaseAttempt();

    }


    if (id === "daniel") {

        unlockSpecialEvidence("access");

    }


    if (id === "victor") {

        unlockSpecialEvidence("maintenance");

    }


    if (id === "elena") {

        unlockSpecialEvidence("fiber");

    }


    renderEvidence();

}


function unlockSpecialEvidence(id) {

    const item =
        evidence.find(e => e.id === id);

    if (!item) return;


    item.unlock = true;


    setTimeout(() => {

        showNotification(
            "NEW LEAD",
            `${item.title} is now available in the Evidence Room.`
        );

        renderEvidence();

    }, 500);

}


function renderAccusation() {

    const container =
        document.getElementById("accusationChoices");

    container.innerHTML = "";

    suspects.forEach(suspect => {

        const button =
            document.createElement("button");

        button.className = "choice";

        button.innerHTML = `

            <strong>${suspect.name}</strong>

            <span>${suspect.role}</span>

        `;

        button.onclick = () =>
            selectAccusation(suspect.id, button);

        container.appendChild(button);

    });

}


function selectAccusation(id, button) {

    game.selectedAccusation = id;


    document.querySelectorAll(".choice")
        .forEach(choice => {
            choice.classList.remove("selected");
        });


    button.classList.add("selected");

}


function makeAccusation() {

    if (!game.selectedAccusation) {

        showNotification(
            "NO SUSPECT SELECTED",
            "Choose a suspect before making your final accusation."
        );

        return;
    }


    if (game.attempts <= 0) {

        showNotification(
            "CASE FAILED",
            "You have used all available investigation attempts."
        );

        return;
    }


    const correctSuspect = "victor";


    game.gameOver = true;


    if (game.selectedAccusation === correctSuspect) {

        showSuccessResult();

    } else {

        game.attempts--;

        updateStats();

        showFailureResult();

    }

}


function showSuccessResult() {

    document.getElementById("resultIcon")
        .textContent = "♛";

    document.getElementById("resultTitle")
        .textContent = "CASE SOLVED";

    document.getElementById("resultMessage")
        .textContent =
        "Your accusation was correct. You connected the evidence and identified the person responsible.";


    document.getElementById("resultDetails")
        .innerHTML = `

            <strong style="color:#c6a15b">
                THE CULPRIT: VICTOR REED
            </strong>

            <br><br>

            Victor used his technician credentials to disable
            the basement camera and exploit the service route.
            He used the spare security card to enter the restricted
            wing shortly before the blackout.

            <br><br>

            The keycard record, disabled camera, wiring blueprint,
            service corridor footprint and access override formed
            the critical chain of evidence.

        `;


    document.getElementById("resultScreen")
        .classList.remove("hidden");


    document.getElementById("headerStatus")
        .textContent = "SOLVED";

}


function showFailureResult() {

    document.getElementById("resultIcon")
        .textContent = "✕";

    document.getElementById("resultTitle")
        .textContent = "WRONG ACCUSATION";

    document.getElementById("resultMessage")
        .textContent =
        "Your theory does not match the complete evidence chain.";


    document.getElementById("resultDetails")
        .innerHTML = `

            <strong style="color:#e15b5b">
                THE CASE REMAINS UNSOLVED
            </strong>

            <br><br>

            You identified a suspicious person, but suspicion alone
            is not enough. Re-examine the keycard records, camera
            evidence, maintenance trail and service route.

        `;


    document.getElementById("resultScreen")
        .classList.remove("hidden");


    document.getElementById("headerStatus")
        .textContent = "FAILED";

}


function increaseProgress(amount) {

    game.progress =
        Math.min(100, game.progress + amount);

    updateStats();

}


function updateStats() {

    const progress =
        Math.min(100, game.progress);


    document.getElementById("clueCount")
        .textContent =
        `${game.cluesFound.length} / 12`;


    document.getElementById("suspectCount")
        .textContent =
        `${game.suspectsInvestigated.length} / 4`;


    document.getElementById("attempts")
        .textContent =
        game.attempts;


    document.getElementById("progressText")
        .textContent =
        `${progress}%`;


    document.getElementById("progressNumber")
        .textContent =
        `${progress}%`;


    document.getElementById("progressBar")
        .style.width =
        `${progress}%`;


    document.getElementById("evidenceCounter")
        .textContent =
        game.cluesFound.length;


    document.getElementById("suspectCounter")
        .textContent =
        `${game.suspectsInvestigated.length} / 4 INVESTIGATED`;

}


function decreaseAttempt() {

    game.attempts =
        Math.max(0, game.attempts - 1);


    updateStats();


    if (game.attempts === 0) {

        showNotification(
            "NO ATTEMPTS REMAINING",
            "Your investigation has become extremely risky."
        );

    }

}


function openModal(content) {

    document.getElementById("modalContent")
        .innerHTML = content;

    document.getElementById("modal")
        .classList.remove("hidden");

}


function closeModal() {

    document.getElementById("modal")
        .classList.add("hidden");

}


document.getElementById("modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeModal();

        }

    });


function showNotification(title, message) {

    const notification =
        document.createElement("div");


    notification.style.position = "fixed";
    notification.style.right = "25px";
    notification.style.bottom = "25px";
    notification.style.zIndex = "300";

    notification.style.width = "320px";

    notification.style.padding = "18px";

    notification.style.background = "#151820";

    notification.style.border =
        "1px solid #343844";

    notification.style.borderLeft =
        "3px solid #c6a15b";

    notification.style.boxShadow =
        "0 20px 50px rgba(0,0,0,.5)";


    notification.innerHTML = `

        <strong style="
            display:block;
            color:#c6a15b;
            font-size:10px;
            letter-spacing:2px;
            margin-bottom:7px;
        ">
            ${title}
        </strong>

        <span style="
            color:#999da7;
            font-size:11px;
            line-height:1.6;
        ">
            ${message}
        </span>

    `;


    document.body.appendChild(notification);


    setTimeout(() => {

        notification.style.opacity = "0";

        notification.style.transform =
            "translateX(20px)";

        notification.style.transition =
            ".4s";

        setTimeout(() => {

            notification.remove();

        }, 400);

    }, 3500);

}


function restartGame() {

    location.reload();

}


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


console.log(
    "THE LAST CLUE — Investigation System Loaded."
);