/* =========================================================
   MOBILE MENU
========================================================= */

function toggleMenu() {

    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");

    if (!menu || !icon) return;

    menu.classList.toggle("open");
    icon.classList.toggle("open");
}


/* Close mobile menu when clicking outside */

document.addEventListener("click", function (event) {

    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");

    if (!menu || !icon) return;

    const hamburgerMenu =
        document.querySelector(".hamburger-menu");

    if (
        menu.classList.contains("open") &&
        !hamburgerMenu.contains(event.target)
    ) {
        menu.classList.remove("open");
        icon.classList.remove("open");
    }

});


/* =========================================================
   NAVBAR ACTIVE LINK
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(
        ".nav-links a, .menu-links a"
    );

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {
            link.classList.add("active");
        }

    });

});


/* =========================================================
   AI CHATBOT
========================================================= */

const aiChatButton =
    document.getElementById("aiChatButton");

const aiChatWindow =
    document.getElementById("aiChatWindow");

const aiCloseButton =
    document.getElementById("aiCloseButton");

const aiMessageInput =
    document.getElementById("aiMessageInput");

const aiSendButton =
    document.getElementById("aiSendButton");

const aiChatMessages =
    document.getElementById("aiChatMessages");

const quickQuestions =
    document.querySelectorAll(
        ".quick-questions button"
    );


/* Open chatbot */

if (aiChatButton) {

    aiChatButton.addEventListener(
        "click",
        function () {

            aiChatWindow.classList.toggle("open");

            const notification =
                document.querySelector(
                    ".chat-notification"
                );

            if (notification) {
                notification.style.display = "none";
            }

            if (
                aiChatWindow.classList.contains("open")
            ) {
                setTimeout(() => {
                    aiMessageInput.focus();
                }, 300);
            }

        }
    );

}


/* Close chatbot */

if (aiCloseButton) {

    aiCloseButton.addEventListener(
        "click",
        function () {

            aiChatWindow.classList.remove("open");

        }
    );

}


/* =========================================================
   ADD MESSAGE
========================================================= */

function addMessage(message, type = "bot") {

    if (!aiChatMessages) return;

    const wrapper =
        document.createElement("div");

    wrapper.className =
        `ai-message ${type}-message`;

    const avatar =
        document.createElement("div");

    avatar.className =
        "message-avatar";

    avatar.innerHTML =
        type === "bot"
            ? '<i class="fa-solid fa-robot"></i>'
            : '<i class="fa-solid fa-user"></i>';

    const content =
        document.createElement("div");

    content.className =
        "message-content";

    const text =
        document.createElement("p");

    text.textContent = message;

    const time =
        document.createElement("span");

    time.className =
        "message-time";

    time.textContent =
        getCurrentTime();

    content.appendChild(text);
    content.appendChild(time);

    wrapper.appendChild(avatar);
    wrapper.appendChild(content);

    aiChatMessages.appendChild(wrapper);

    aiChatMessages.scrollTop =
        aiChatMessages.scrollHeight;
}


/* =========================================================
   CURRENT TIME
========================================================= */

function getCurrentTime() {

    return new Date().toLocaleTimeString(
        [],
        {
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


/* =========================================================
   TYPING INDICATOR
========================================================= */

function showTyping() {

    if (!aiChatMessages) return;

    const typing =
        document.createElement("div");

    typing.className =
        "ai-message bot-message";

    typing.id =
        "typingIndicator";

    typing.innerHTML = `

        <div class="message-avatar">
            <i class="fa-solid fa-robot"></i>
        </div>

        <div class="message-content">

            <div class="typing-message">

                <span></span>
                <span></span>
                <span></span>

            </div>

        </div>

    `;

    aiChatMessages.appendChild(typing);

    aiChatMessages.scrollTop =
        aiChatMessages.scrollHeight;
}


function removeTyping() {

    const typing =
        document.getElementById(
            "typingIndicator"
        );

    if (typing) {
        typing.remove();
    }

}


/* =========================================================
   DEMO AI RESPONSE
========================================================= */

function getDemoResponse(question) {

    const q =
        question.toLowerCase().trim();


    if (
        q.includes("who is sandip") ||
        q.includes("about sandip")
    ) {

        return `
Sandip Samanta is a PHP & Laravel Web Developer
who builds responsive and database-driven web applications.
He works with PHP, Laravel, MySQL, JavaScript,
Bootstrap, jQuery and AJAX.
        `.trim();

    }


    if (
        q.includes("skill") ||
        q.includes("technology") ||
        q.includes("technologies")
    ) {

        return `
Sandip's main skills include PHP, Laravel, MySQL,
HTML5, CSS3, Bootstrap 5, JavaScript, jQuery,
AJAX, Blade, Git, GitHub, REST API,
OpenAI API and Gemini API.
        `.trim();

    }


    if (
        q.includes("project") ||
        q.includes("projects")
    ) {

        return `
Sandip has worked on projects including
AI Resume & Job Matching System,
OTP Authentication System and
Laravel CRUD Dashboard.
        `.trim();

    }


    if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("hire")
    ) {

        return `
You can contact Sandip through
sandipsamanta35284@gmail.com.
You can also connect with him through
LinkedIn or GitHub.
        `.trim();

    }


    if (
        q.includes("laravel")
    ) {

        return `
Laravel is Sandip's primary backend framework.
He uses Laravel with PHP, MySQL, Blade,
AJAX and REST APIs to build web applications.
        `.trim();

    }


    if (
        q.includes("github")
    ) {

        return `
You can check Sandip's projects and source code
through his GitHub profile.
        `.trim();

    }


    if (
        q.includes("hello") ||
        q.includes("hi") ||
        q.includes("hey")
    ) {

        return `
Hello 👋 I'm Sandip's AI assistant.
Ask me about his skills, projects,
experience or contact information.
        `.trim();

    }


    return `
Thanks for your question! 😊

I'm currently running in demo mode.
You can ask me about Sandip's skills,
projects, Laravel experience or contact details.
    `.trim();

}


/* =========================================================
   SEND MESSAGE
========================================================= */

function sendMessage() {

    if (!aiMessageInput) return;

    const message =
        aiMessageInput.value.trim();

    if (!message) return;


    /* User message */

    addMessage(
        message,
        "user"
    );


    aiMessageInput.value = "";

    aiMessageInput.disabled = true;

    if (aiSendButton) {
        aiSendButton.disabled = true;
    }


    /* Typing */

    showTyping();


    /* Demo response */

    setTimeout(() => {

        removeTyping();

        const response =
            getDemoResponse(message);

        addMessage(
            response,
            "bot"
        );

        aiMessageInput.disabled = false;

        if (aiSendButton) {
            aiSendButton.disabled = false;
        }

        aiMessageInput.focus();

    }, 800);

}


/* Send button */

if (aiSendButton) {

    aiSendButton.addEventListener(
        "click",
        sendMessage
    );

}


/* Enter key */

if (aiMessageInput) {

    aiMessageInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" &&
                !event.shiftKey
            ) {

                event.preventDefault();

                sendMessage();

            }

        }
    );

}


/* =========================================================
   QUICK QUESTIONS
========================================================= */

quickQuestions.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            const question =
                this.dataset.question;

            if (!question) return;

            aiMessageInput.value =
                question;

            sendMessage();

        }
    );

});


/* =========================================================
   ESCAPE CLOSE CHAT
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            if (
                aiChatWindow &&
                aiChatWindow.classList.contains("open")
            ) {

                aiChatWindow.classList.remove(
                    "open"
                );

            }

        }

    }
);


/* =========================================================
   CHATBOT PREVENT PAGE SCROLL
========================================================= */

if (aiChatMessages) {

    aiChatMessages.addEventListener(
        "wheel",
        function (event) {

            if (
                this.scrollHeight >
                this.clientHeight
            ) {
                event.stopPropagation();
            }

        }
    );

}