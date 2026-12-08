
let settings = [
    [0, 1, 1],
    [0, 1, 1]
];

let answers = [
    [1, 0, 0],
    [2, 2, 1]
];

let lighting = ["Dim", "Soft", "Bright"];
let activity = ["Quiet", "Moderate", "Lively"];
let seating = ["Individual", "Group"];

let lightingClasses = ["dim", "soft", "bright"];
let activityClasses = ["quiet", "moderate", "lively"];
let seatingClasses = ["solo", "shared"];

let categories = ["Lighting", "Activity", "Seating"];

let feedback = [
    [
        [
            "The lighting is too dim to comfortably read notes.",
            "Soft lighting creates the gentler environment Person A wants.",
            "Bright lighting conflicts with Person A's preference."
        ],
        [
            "A quiet environment reduces distractions.",
            "Nearby conversations may interrupt concentration.",
            "A lively crowd may make studying difficult."
        ],
        [
            "Individual seating provides personal space for studying.",
            "Group seating is less suited to independent work."
        ]
    ],

    [
        [
            "Dim lighting makes it harder to see friends.",
            "Person B would prefer a brighter environment.",
            "Bright lighting provides the visibility Person B wants."
        ],
        [
            "A quiet environment lacks the energy Person B enjoys.",
            "Person B would prefer a livelier atmosphere.",
            "A lively environment matches Person B's preferences."
        ],
        [
            "Individual seating makes group conversations more difficult.",
            "Group seating allows friends to face each other and talk."
        ]
    ]
];

document.getElementById("sceneB").innerHTML =
    document.getElementById("sceneA").innerHTML;

function changeSetting(person, setting) {
    settings[person][setting]++;

    if (setting === 2) {
        if (settings[person][setting] > 1) {
            settings[person][setting] = 0;
        }
    } else {
        if (settings[person][setting] > 2) {
            settings[person][setting] = 0;
        }
    }

    updateScenes();

    document.getElementById("results").hidden = true;
}

function updateScenes() {
    document.getElementById("lightA").textContent =
        lighting[settings[0][0]];

    document.getElementById("activityA").textContent =
        activity[settings[0][1]];

    document.getElementById("seatingA").textContent =
        seating[settings[0][2]];

    document.getElementById("lightB").textContent =
        lighting[settings[1][0]];

    document.getElementById("activityB").textContent =
        activity[settings[1][1]];

    document.getElementById("seatingB").textContent =
        seating[settings[1][2]];

    document.getElementById("sceneA").className =
        "scene " +
        lightingClasses[settings[0][0]] + " " +
        activityClasses[settings[0][1]] + " " +
        seatingClasses[settings[0][2]];

    document.getElementById("sceneB").className =
        "scene " +
        lightingClasses[settings[1][0]] + " " +
        activityClasses[settings[1][1]] + " " +
        seatingClasses[settings[1][2]];
}

function checkScore() {
    let scoreA = 0;
    let scoreB = 0;

    let feedbackA = "";
    let feedbackB = "";

    for (let i = 0; i < 3; i++) {
        if (settings[0][i] === answers[0][i]) {
            scoreA++;

            feedbackA +=
                "<span class='correct'>✓ " +
                categories[i] +
                "</span><br>";
        } else {
            feedbackA +=
                "<span class='incorrect'>✗ " +
                categories[i] +
                "</span><br>";
        }

        feedbackA += feedback[0][i][settings[0][i]];
        feedbackA += "<br><br>";

        if (settings[1][i] === answers[1][i]) {
            scoreB++;

            feedbackB +=
                "<span class='correct'>✓ " +
                categories[i] +
                "</span><br>";
        } else {
            feedbackB +=
                "<span class='incorrect'>✗ " +
                categories[i] +
                "</span><br>";
        }

        feedbackB += feedback[1][i][settings[1][i]];
        feedbackB += "<br><br>";
    }

    feedbackA +=
        "<strong>Research connection</strong><br>" +
        "Research on university study spaces identifies disruptive noise and uncomfortable lighting as barriers to concentration. Students also value comfortable and flexible seating (Canal et al.).";

    feedbackB +=
        "<strong>Research connection</strong><br>" +
        "Project for Public Spaces emphasizes social interaction, comfort, and seating choices as important qualities of successful public spaces.";

    let total = scoreA + scoreB;

    document.getElementById("score").textContent =
        "Score: " + total + "/6";

    document.getElementById("scoreA").textContent =
        "Person A: " + scoreA + "/3";

    document.getElementById("scoreB").textContent =
        "Person B: " + scoreB + "/3";

    document.getElementById("feedbackA").innerHTML =
        feedbackA;

    document.getElementById("feedbackB").innerHTML =
        feedbackB;

    if (total === 6) {
        document.getElementById("message").textContent =
            "Level complete! Neither environment is objectively better than the other. The same physical space can provide completely different experiences depending on an individual's needs and preferences.";

        document.getElementById("score").style.color =
            "#8fdfa7";
    } else {
        document.getElementById("message").textContent =
            "Not quite! Read the feedback and adjust each environment to better match the student's preferences.";

        document.getElementById("score").style.color =
            "#f4c58b";
    }

    document.getElementById("results").hidden = false;
}

function resetGame() {
    settings = [
        [0, 1, 1],
        [0, 1, 1]
    ];

    updateScenes();

    document.getElementById("results").hidden = true;
}

updateScenes();
