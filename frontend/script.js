AOS.init();
document.getElementById("year").textContent = new Date().getFullYear();

// --- Language Data ---
const langData = {
    'en': {
        'home': 'Home',
        'features': 'Features',
        'about': 'About',
        'resources': 'Resources',
        'loginSignup': 'Login/Signup',
        'supportingHeader': 'Supporting <span class="text-green-600">Campus Mental Health</span>', // Changed to include span
        'supportingText': 'CareSpace provides a safe space for students to connect with professionals, track well-being, and access trusted resources to improve mental health on campus.',
        'offlineSupport': 'Offline Support →',
        'aiSupport': 'AI Support →',
        'learnMore': 'Learn More',
        'premiumModelHeader': 'Unlock More with Our Premium Model',
        'premiumModelText': 'Upgrade to our premium plan for unlimited anonymous chats, therapy sessions off-campus, and personalized recommendations from our AI assistant.',
        'explorePremium': 'Explore Premium',
        'platformFeaturesHeader': 'Platform Features',
        'aiChatTitle': 'Anonymous Chat',
        'aiChatText': 'Click here to talk with your Collegemates Anonymously',
        'aiChatbotTitle': 'AI Chatbot',
        'aiChatbotText': 'Click here to talk with our AI Assistant',
        'moodTrackingTitle': 'Mood Tracking',
        'moodTrackingText': 'Click here to monitor your emotional well-being.',
        'resourceLibraryTitle': 'Resource Library',
        'resourceLibraryText': 'Click here to access guides, tips, and exercises.',
        'aboutHeader': 'About CareSpace',
        'aboutText': 'CareSpace is designed to support students facing mental health challenges. Our goal is to reduce stigma, provide accessible help, and create a caring community where every student feels heard and supported.',
        'helpfulResourcesHeader': 'Helpful Resources',
        'copingStrategiesTitle': 'Coping Strategies',
        'copingStrategiesText': 'Click here to learn effective ways to manage stress and anxiety.',
        'meditationGuidesTitle': 'Meditation Guides',
        'meditationGuidesText': 'Click here for mindfulness and relaxation exercises.',
        'emergencyContactsTitle': 'Emergency Contacts',
        'emergencyContactsText': 'Helplines and local support for urgent assistance.',
        'getInTouchHeader': 'Get in Touch',
        'getInTouchText': 'We’re here to listen and support you anytime.',
        'yourName': 'Your Name',
        'yourEmail': 'Your Email',
        'yourMessage': 'Your Message',
        'sendMessage': 'Send Message',
        'allRightsReserved': 'All rights reserved.',
        'loginHeader': 'Login to CareSpace',
        'email': 'Email',
        'password': 'Password',
        'login': 'Login',
        'noAccount': "Don't have an account?",
        'signup': "Sign up",
        'or': "or",
        'loginWithGoogle': "Login with Google",
        'createAccountHeader': 'Create an Account',
        'fullName': 'Full Name (e.g., John Doe)',
        'phoneNumber': 'Phone Number (e.g., 9876543210)',
        'dob': 'Date of Birth',
        'college': 'College (e.g., IIT Delhi)',
        'fieldOfStudy': 'Field of Study (e.g., Computer Science)',
        'signupBtn': 'Sign Up',
        'alreadyHaveAccount': 'Already have an account?',
        'bookSessionHeader': 'Book a Session With Your College Counsellor',
        'viewProfile': 'View Profile',
        'book': 'Book',
        'nextOnlineSlot': 'Next online slot:',
        'speaks': 'Speaks:',
        'experience': 'years of experience',
        'expertise': 'Expertise:'
    },
    'hi': {
        'home': 'होम',
        'features': 'विशेषताएँ',
        'about': 'के बारे में',
        'resources': 'संसाधन',
        'loginSignup': 'लॉगिन/साइनअप',
        'supportingHeader': 'कैंपस <span class="text-green-600">मानसिक स्वास्थ्य</span> का समर्थन करना', // Changed to include span
        'supportingText': 'केयरस्पेस छात्रों को पेशेवरों से जुड़ने, स्वास्थ्य को ट्रैक करने और कैंपस में मानसिक स्वास्थ्य को बेहतर बनाने के लिए विश्वसनीय संसाधनों तक पहुंचने के लिए एक सुरक्षित स्थान प्रदान करता है।',
        'offlineSupport': 'ऑफलाइन समर्थन →',
        'aiSupport': 'एआई समर्थन →',
        'learnMore': 'और जानें',
        'premiumModelHeader': 'हमारे प्रीमियम मॉडल के साथ और अधिक अनलॉक करें',
        'premiumModelText': 'असीमित अनाम चैट, कैंपस के बाहर थेरेपी सत्र और हमारे एआई सहायक से व्यक्तिगत अनुशंसाओं के लिए हमारी प्रीमियम योजना में अपग्रेड करें।',
        'explorePremium': 'प्रीमियम एक्सप्लोर करें',
        'platformFeaturesHeader': 'प्लैटफ़ॉर्म विशेषताएँ',
        'aiChatTitle': 'अनाम चैट',
        'aiChatText': 'अपने कॉलेज के साथियों से गुमनाम रूप से बात करने के लिए यहां क्लिक करें',
        'aiChatbotTitle': 'एआई चैटबॉट',
        'aiChatbotText': 'हमारे एआई सहायक से बात करने के लिए यहां क्लिक करें',
        'moodTrackingTitle': 'मूड ट्रैकिंग',
        'moodTrackingText': 'अपनी भावनात्मक भलाई की निगरानी के लिए यहां क्लिक करें।',
        'resourceLibraryTitle': 'संसाधन लाइब्रेरी',
        'resourceLibraryText': 'मार्गदर्शिकाएं, टिप्स और अभ्यास तक पहुंचने के लिए यहां क्लिक करें।',
        'aboutHeader': 'केयरस्पेस के बारे में',
        'aboutText': 'केयरस्पेस को मानसिक स्वास्थ्य चुनौतियों का सामना कर रहे छात्रों का समर्थन करने के लिए डिज़ाइन किया गया है। हमारा लक्ष्य कलंक को कम करना, सुलभ सहायता प्रदान करना और एक देखभाल करने वाला समुदाय बनाना है जहां हर छात्र को सुना और समर्थित महसूस हो।',
        'helpfulResourcesHeader': 'मददगार संसाधन',
        'copingStrategiesTitle': 'मुकाबला करने की रणनीतियाँ',
        'copingStrategiesText': 'तनाव और चिंता को प्रबंधित करने के प्रभावी तरीकों को जानने के लिए यहां क्लिक करें।',
        'meditationGuidesTitle': 'ध्यान मार्गदर्शिकाएँ',
        'meditationGuidesText': 'माइंडफुलनेस और विश्राम अभ्यासों के लिए यहां क्लिक करें।',
        'emergencyContactsTitle': 'आपातकालीन संपर्क',
        'emergencyContactsText': 'त्वरित सहायता के लिए हेल्पलाइन और स्थानीय सहायता।',
        'getInTouchHeader': 'संपर्क करें',
        'getInTouchText': 'हम आपको कभी भी सुनने और समर्थन देने के लिए यहां हैं।',
        'yourName': 'आपका नाम',
        'yourEmail': 'आपका ईमेल',
        'yourMessage': 'आपका संदेश',
        'sendMessage': 'संदेश भेजें',
        'allRightsReserved': 'सभी अधिकार सुरक्षित हैं।',
        'loginHeader': 'केयरस्पेस में लॉग इन करें',
        'email': 'ईमेल',
        'password': 'पासवर्ड',
        'login': 'लॉग इन करें',
        'noAccount': "खाता नहीं है?",
        'signup': "साइन अप करें",
        'or': "या",
        'loginWithGoogle': "गूगल से लॉग इन करें",
        'createAccountHeader': 'एक खाता बनाएं',
        'fullName': 'पूरा नाम (उदा. जॉन डो)',
        'phoneNumber': 'फोन नंबर (उदा. 9876543210)',
        'dob': 'जन्म तिथि',
        'college': 'कॉलेज (उदा. आईआईटी दिल्ली)',
        'fieldOfStudy': 'अध्ययन का क्षेत्र (उदा. कंप्यूटर विज्ञान)',
        'signupBtn': 'साइन अप करें',
        'alreadyHaveAccount': 'पहले से ही एक खाता है?',
        'bookSessionHeader': 'अपने कॉलेज के काउंसलर के साथ एक सत्र बुक करें',
        'viewProfile': 'प्रोफ़ाइल देखें',
        'book': 'बुक करें',
        'nextOnlineSlot': 'अगला ऑनलाइन स्लॉट:',
        'speaks': 'बोलता है:',
        'experience': 'वर्षों का अनुभव',
        'expertise': 'विशेषज्ञता:'
    }
};

// --- General Functions ---
function toggleContent(cardId, contentId) {
    const card = document.getElementById(cardId);
    const content = document.getElementById(contentId);
    if (card && content) {
        card.addEventListener('click', () => {
            content.classList.toggle('hidden');
        });
    }
}

// --- Home Page Logic (index.html) ---
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// --- Mood Tracking and Chart Logic (Combined) ---
let moodChartInstance = null;
let moodScores = [6, 8, 4, 9, 7, 5, 8];

/**
 * Creates a new bar chart or updates an existing one with new data using ApexCharts.
 * @param {Array<number>} moodData - An array of 7 mood scores (0-10).
 */
function createMoodChart(moodData) {
    const chartContainer = document.getElementById('moodChart');
    if (!chartContainer) return;

    const options = {
        series: [{
            name: 'Mood Score',
            data: moodData
        }],
        chart: {
            type: 'bar',
            height: '100%',
            width: '100%',
            toolbar: {
                show: false
            }
        },
        plotOptions: {
            bar: {
                borderRadius: 4,
                horizontal: false,
                columnWidth: '55%',
            }
        },
        dataLabels: {
            enabled: false
        },
        xaxis: {
            categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            title: {
                text: 'Days of the Week'
            }
        },
        yaxis: {
            min: 0,
            max: 10,
            title: {
                text: 'Mood Scale (0-10)'
            }
        },
        colors: ['#10B981'] // Tailwind's green-600
    };

    if (moodChartInstance) {
        // If the chart already exists, update its data
        moodChartInstance.updateOptions(options);
    } else {
        // Otherwise, create a new chart instance
        moodChartInstance = new ApexCharts(chartContainer, options);
        moodChartInstance.render();
    }
}

const moodTrackingCard = document.getElementById('mood-tracking-card');
const moodTrackingContent = document.getElementById('mood-tracking-content');
const submitMoodBtn = document.getElementById('submit-mood-entry');
const moodTextElement = document.getElementById('mood-text');
const moodOptions = document.querySelectorAll('.mood-option');

const moodHierarchy = {
    0: "Terrible 😩",
    1: "Very Bad 😔",
    2: "Bad 🙁",
    3: "A Little Down 😞",
    4: "Okay 🙂",
    5: "Neutral 😐",
    6: "Good 😊",
    7: "Very Good 😄",
    8: "Happy 😁",
    9: "Great! 🤩",
    10: "Fantastic! 🥳"
};

if (moodTrackingCard && moodTrackingContent) {
    moodTrackingCard.addEventListener('click', () => {
        const isHidden = moodTrackingContent.classList.toggle('hidden');
        if (!isHidden) {
            createMoodChart(moodScores);
        }
    });
}

if (submitMoodBtn) {
    submitMoodBtn.addEventListener('click', () => {
        const selectedOption = document.querySelector('.mood-option.bg-green-600');
        if (selectedOption) {
            const selectedMoodScore = parseInt(selectedOption.getAttribute('data-mood'));
            const todayIndex = (new Date().getDay() + 6) % 7;
            moodScores[todayIndex] = selectedMoodScore;
            createMoodChart(moodScores);
            alert('Mood entry submitted!');
        } else {
            alert('Please select a mood before submitting.');
        }
    });
}

if (moodOptions) {
    moodOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedMood = option.getAttribute('data-mood');
            if (moodTextElement) {
                moodTextElement.textContent = moodHierarchy[selectedMood];
            }
            moodOptions.forEach(opt => opt.classList.remove('bg-green-600', 'text-white'));
            option.classList.add('bg-green-600', 'text-white');
        });
    });
}

// Event listeners for the other expandable sections
toggleContent('coping-card', 'coping-content');
toggleContent('meditation-card', 'meditation-content');
toggleContent('contacts-card', 'contacts-content');
toggleContent('anonymous-chat-card', 'anonymous-chat-content');
toggleContent('resource-library-card', 'resource-library-content');


// --- Mock Chatbot Logic (for Anonymous Chat) ---
const chatbox = document.getElementById('chatbot-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const predefinedResponses = {
    "hello": "Hi there! How are you feeling today?",
    "i'm feeling sad": "I'm sorry to hear that. It's okay to feel sad. You might find our meditation guides helpful.",
    "i'm feeling stressed": "Stress is common, but you don't have to carry it alone. Our coping strategies section has some great tips.",
    "thank you": "You're welcome! I'm here if you need anything else.",
    "how can you help": "I can help by providing resources, guiding you to meditation exercises, and offering emergency contacts. What do you need today?",
    "default": "I'm not sure I understand. Can you please rephrase that?"
};

if (sendBtn && userInput && chatbox) {
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const message = userInput.value.trim();
        if (message === "") return;

        // User message
        const userMessageDiv = document.createElement('div');
        userMessageDiv.classList.add('bg-green-500', 'text-white', 'p-3', 'rounded-lg', 'self-end', 'max-w-[80%]', 'ml-auto');
        userMessageDiv.textContent = message;
        chatbox.appendChild(userMessageDiv);

        // Clear input and scroll to bottom
        userInput.value = '';
        chatbox.scrollTop = chatbox.scrollHeight;

        // Bot response
        setTimeout(() => {
            const botMessageDiv = document.createElement('div');
            botMessageDiv.classList.add('bg-gray-100', 'text-gray-800', 'p-3', 'rounded-lg', 'self-start', 'max-w-[80%]');
            
            const lowerCaseMessage = message.toLowerCase();
            let response = predefinedResponses["default"];
            for (const key in predefinedResponses) {
                if (lowerCaseMessage.includes(key)) {
                    response = predefinedResponses[key];
                    break;
                }
            }
            botMessageDiv.textContent = response;
            chatbox.appendChild(botMessageDiv);
            chatbox.scrollTop = chatbox.scrollHeight;
        }, 500); // Simulate a delay
    }
}

// --- Mock AI Chatbot Logic (for AI Chat) ---
const chatboxAi = document.getElementById('chatbot-messages-ai');
const userInputAi = document.getElementById('user-input-ai');
const sendBtnAi = document.getElementById('send-btn-ai');

const predefinedResponsesAi = {
    "hello": "Hi there! I'm here to help. What's on your mind?",
    "what can you do": "I can provide information, offer coping strategies, guide you to resources, and just be a listening ear. What do you need?",
    "i'm stressed": "I understand. Stress can be overwhelming. Try taking a few deep breaths. You can also check out the 'Coping Strategies' section for some helpful tips.",
    "i feel lonely": "Feeling lonely is a very human experience. Connecting with others can help. Our 'Anonymous Chat' feature is a great way to talk with other students. I'm also here to listen.",
    "i'm sad": "I'm sorry you're feeling sad. It's important to acknowledge your feelings. Sometimes, journaling or listening to calming music can help. Remember, it's okay to not be okay.",
    "thank you": "You're welcome. I'm glad I could help. Please don't hesitate to reach out again.",
    "default": "I'm not sure I understand. Can you please ask me something else?"
};

if (sendBtnAi && userInputAi && chatboxAi) {
    sendBtnAi.addEventListener('click', sendMessageAi);
    userInputAi.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessageAi();
        }
    });

    function sendMessageAi() {
        const message = userInputAi.value.trim();
        if (message === "") return;

        // User message
        const userMessageDiv = document.createElement('div');
        userMessageDiv.classList.add('bg-green-500', 'text-white', 'p-3', 'rounded-lg', 'self-end', 'max-w-[80%]', 'ml-auto');
        userMessageDiv.textContent = message;
        chatboxAi.appendChild(userMessageDiv);

        // Clear input and scroll to bottom
        userInputAi.value = '';
        chatboxAi.scrollTop = chatboxAi.scrollHeight;

        // Bot response
        setTimeout(() => {
            const botMessageDiv = document.createElement('div');
            botMessageDiv.classList.add('bg-gray-100', 'text-gray-800', 'p-3', 'rounded-lg', 'self-start', 'max-w-[80%]');
            
            const lowerCaseMessage = message.toLowerCase();
            let response = predefinedResponsesAi["default"];
            for (const key in predefinedResponsesAi) {
                if (lowerCaseMessage.includes(key)) {
                    response = predefinedResponsesAi[key];
                    break;
                }
            }
            botMessageDiv.textContent = response;
            chatboxAi.appendChild(botMessageDiv);
            chatboxAi.scrollTop = chatboxAi.scrollHeight;
        }, 500); // Simulate a delay
    }
}

// --- Auth Page Logic (auth.html) ---
const urlParams = new URLSearchParams(window.location.search);
const view = urlParams.get('view');

const authSection = document.getElementById('auth-section');
const therapistDirectory = document.getElementById('therapist-directory');

if (authSection && therapistDirectory) {
    if (view === 'therapists') {
        authSection.classList.add('hidden');
        therapistDirectory.classList.remove('hidden');
    } else {
        authSection.classList.remove('hidden');
        therapistDirectory.classList.add('hidden');
    }
}

// Toggle between login and signup forms on auth.html
const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const loginFormContainer = document.getElementById('login-form-container');
const signupFormContainer = document.getElementById('signup-form-container');

if (showSignupLink && showLoginLink && loginFormContainer && signupFormContainer) {
    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.add('hidden');
        signupFormContainer.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupFormContainer.classList.add('hidden');
        loginFormContainer.classList.remove('hidden');
    });
}

// --- Language Toggle Logic ---
function setLanguage(lang) {
    localStorage.setItem('careSpaceLang', lang);
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        // Special handling for supportingHeader to preserve inner HTML (the span)
        if (key === 'supportingHeader') {
            if (langData[lang][key]) {
                el.innerHTML = langData[lang][key];
            }
        } else {
            if (langData[lang][key]) {
                el.textContent = langData[lang][key];
            }
        }
    });

    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (langData[lang][key]) {
            el.placeholder = langData[lang][key];
        }
    });

    // Handle the fixed text within other strings like "years of experience"
    const experienceText = document.querySelectorAll('.therapist-experience');
    if (experienceText) {
        experienceText.forEach(el => {
            const years = el.getAttribute('data-years');
            if (years) { // Ensure data-years exists
                el.textContent = `${years}+ ${langData[lang]['experience']}`;
            }
        });
    }
}

const langToggleBtn = document.getElementById('lang-toggle');
const mobileLangToggleBtn = document.getElementById('mobile-lang-toggle'); // Get the mobile toggle button as well

let currentLang = localStorage.getItem('careSpaceLang') || 'en';
setLanguage(currentLang); // Set initial language on load

if (langToggleBtn) {
    langToggleBtn.textContent = currentLang === 'en' ? 'HI / EN' : 'EN / HI'; // Set initial text for desktop
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'hi' : 'en';
        langToggleBtn.textContent = currentLang === 'en' ? 'HI / EN' : 'EN / HI';
        if (mobileLangToggleBtn) { // Update mobile button too
            mobileLangToggleBtn.textContent = currentLang === 'en' ? 'HI / EN' : 'EN / HI';
        }
        setLanguage(currentLang);
    });
}

if (mobileLangToggleBtn) { // Handle mobile toggle separately if it exists
    mobileLangToggleBtn.textContent = currentLang === 'en' ? 'HI / EN' : 'EN / HI'; // Set initial text for mobile
    mobileLangToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'hi' : 'en';
        mobileLangToggleBtn.textContent = currentLang === 'en' ? 'HI / EN' : 'EN / HI';
        if (langToggleBtn) { // Update desktop button too
            langToggleBtn.textContent = currentLang === 'en' ? 'HI / EN' : 'EN / HI';
        }
        setLanguage(currentLang);
    });
}
// ... existing code ...

/**
 * Handles the redirection to the PHQ-9 form page.
 */
function openPHQ9Form() {
    window.location.href = 'feedback.html';
}

// Event listener for the form submission on feedback.html
const phq9Form = document.getElementById('phq-9-form');
if (phq9Form) {
    phq9Form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let score = 0;
        let allAnswered = true;
        
        for (let i = 1; i <= 9; i++) {
            const questionName = `q${i}`;
            const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
            
            if (selectedOption) {
                score += parseInt(selectedOption.value);
            } else {
                allAnswered = false;
                break;
            }
        }
        
        if (allAnswered) {
            alert(`Thank you for your feedback! Your PHQ-9 score is: ${score}`);
            // In a real application, you would send this score to a server
            // For example:
            // fetch('/submit-phq9', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ score: score })
            // }).then(response => response.json())
            //   .then(data => console.log(data))
            //   .catch(error => console.error('Error:', error));
            
        } else {
            alert('Please answer all questions before submitting.');
        }
    });
}