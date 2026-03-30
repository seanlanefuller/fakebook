// Fakebook - Hilarious Fake Social Network
// All data is fictional and meant to be funny!

// Fake Users Database
const fakeUsers = [
    {
        id: 1,
        name: "Karen Complainsalot",
        avatar: "😤",
        bio: "Manager Summoner | Yelp Elite 2024 | Essential Oils Enthusiast"
    },
    {
        id: 2,
        name: "Chad Brosworth",
        avatar: "🏋️",
        bio: "Gym Rat 💪 | Protein Shake Connoisseur | Do You Even Lift?"
    },
    {
        id: 3,
        name: "Brenda Minion-Memes",
        avatar: "👵",
        bio: "Grandma | Minion Meme Collector | LOL (Lots of Love)"
    },
    {
        id: 4,
        name: "Gary Conspiracy",
        avatar: "👽",
        bio: "Truth Seeker | The Government is Watching | Wake Up Sheeple"
    },
    {
        id: 5,
        name: "Linda MLM-Queen",
        avatar: "💰",
        bio: "Boss Babe 👑 | CEO of My Own Business | DM Me for Opportunities!"
    },
    {
        id: 6,
        name: "Bob Overshare",
        avatar: "🤓",
        bio: "Just a guy sharing EVERYTHING about my life | TMI is my middle name"
    },
    {
        id: 7,
        name: "Tiffany Vaguebook",
        avatar: "😢",
        bio: "Some people... 😔 | If you know, you know | Don't ask me what's wrong"
    },
    {
        id: 8,
        name: "Brad Humblebrag",
        avatar: "😎",
        bio: "Accidentally Successful | Just Lucky I Guess | #Blessed"
    },
    {
        id: 9,
        name: "Susan Chain-Letter",
        avatar: "📧",
        bio: "Forward this or bad luck for 7 years! | Share if you love Jesus"
    },
    {
        id: 10,
        name: "Derek Fake-News",
        avatar: "📰",
        bio: "Sharing Truth (Unverified) | Research = 5 min on Google"
    }
];

// Hilarious Fake Posts
const fakePosts = [
    {
        userId: 1,
        text: "I NEED to speak to whoever is in charge of the weather right now. This is UNACCEPTABLE. I specifically requested sunshine for my outdoor brunch and got clouds instead. I'll be leaving a 1-star review on Yelp for Mother Nature. 😤",
        likes: 3,
        comments: [
            { userId: 4, text: "The government controls the weather with chemtrails. Wake up!" },
            { userId: 2, text: "Just lift weights indoors bro" }
        ],
        timestamp: Date.now() - 1000 * 60 * 15
    },
    {
        userId: 2,
        text: "Just finished my 47th set of bicep curls. Feeling PUMPED 💪💪💪 Remember bros: if you're not taking 15 protein shakes a day, are you even trying? Also, here's a selfie of me at the gym (taken in the mirror, obviously). #GymLife #AlphaMode #DoYouEvenLift",
        image: "💪",
        likes: 127,
        comments: [
            { userId: 6, text: "Bro that's inspiring! I just ate 3 pizzas but tomorrow I'll start" },
            { userId: 1, text: "Can you please put a shirt on? This is a family website." }
        ],
        timestamp: Date.now() - 1000 * 60 * 45
    },
    {
        userId: 3,
        text: "LOL (Lots of Love) to everyone!!! Here's a funny minion picture I found!!! 😂😂😂 Share if you love your grandkids!!! 💛💛💛",
        image: "🍌",
        likes: 2,
        comments: [
            { userId: 6, text: "Brenda, LOL means 'Laugh Out Loud' not 'Lots of Love'..." },
            { userId: 3, text: "That's nice dear LOL (Lots of Love) 💛" }
        ],
        timestamp: Date.now() - 1000 * 60 * 90
    },
    {
        userId: 4,
        text: "THEY don't want you to know this, but the birds aren't real. They're government surveillance drones. I've done my research (watched 3 YouTube videos). The TRUTH is out there. Why do you think they sit on power lines? CHARGING. Wake up sheeple! 🐑👁️",
        likes: 12,
        comments: [
            { userId: 10, text: "FINALLY someone speaking FACTS! Share this before they delete it!" },
            { userId: 8, text: "I mean, I have a PhD in ornithology, but sure, YouTube videos work too..." }
        ],
        timestamp: Date.now() - 1000 * 60 * 120
    },
    {
        userId: 5,
        text: "Hey hun! 💕 I noticed you're not living your BEST life yet! 😱 Want to be your own boss and make $10,000 a month from home? 💰💰💰 DM me about this AMAZING opportunity! All you need is $500 to start and to recruit 47 of your closest friends! #BossBabe #MLM #NotAPyramidScheme #TriangleOfSuccess",
        likes: 0,
        comments: [
            { userId: 1, text: "This is a pyramid scheme. Reported." },
            { userId: 5, text: "It's not a pyramid, it's a TRIANGLE of opportunity! 📐✨" }
        ],
        timestamp: Date.now() - 1000 * 60 * 180
    },
    {
        userId: 6,
        text: "Day 47 of my fungal infection update: The cream is working but now my left toe is a different color than my right toe. Also, I had diarrhea this morning. Probably from the gas station sushi. Speaking of which, here's what it looked like... (just kidding, but I thought about posting it). Anyway, how's everyone's day going? 🤢",
        likes: 1,
        comments: [
            { userId: 1, text: "Bob, PLEASE stop sharing these things." },
            { userId: 6, text: "But Karen, we're friends! Friends share everything!" }
        ],
        timestamp: Date.now() - 1000 * 60 * 240
    },
    {
        userId: 7,
        text: "Some people really need to learn how to treat others... 😔💔 I'm not going to say who or what happened, but if you know, you know. Feeling betrayed. Don't ask me about it.",
        likes: 8,
        comments: [
            { userId: 3, text: "What happened sweetie??? LOL (Lots of Love) 💛" },
            { userId: 7, text: "I don't want to talk about it... 😢" },
            { userId: 2, text: "Bro just lift weights, solves everything" }
        ],
        timestamp: Date.now() - 1000 * 60 * 300
    },
    {
        userId: 8,
        text: "Ugh, so embarrassed 😅 I accidentally bought a THIRD vacation home in the Hamptons. I was trying to buy a coffee and clicked the wrong button on my phone. Anyone else have this problem? So relatable! #JustBillionaireThings #Blessed #HumbleBrag",
        likes: 45,
        comments: [
            { userId: 1, text: "This is the most tone-deaf thing I've ever read." },
            { userId: 8, text: "Thanks Karen! I know, I'm so down to earth 😊" }
        ],
        timestamp: Date.now() - 1000 * 60 * 360
    },
    {
        userId: 9,
        text: "⚠️ URGENT ⚠️ Fakebook is shutting down TOMORROW unless 1 MILLION people share this post!!! Share now or lose all your photos!!! Bill Gates told me personally!!! This is NOT a hoax!!! I'm a lawyer and this is legally binding!!! SHARE NOW!!! 🚨🚨🚨",
        likes: 156,
        comments: [
            { userId: 10, text: "I KNEW IT! Sharing now!" },
            { userId: 4, text: "This is what THEY want you to believe. The truth is even worse." },
            { userId: 8, text: "I actually know Bill Gates and he didn't say this, but okay..." }
        ],
        timestamp: Date.now() - 1000 * 60 * 420
    },
    {
        userId: 10,
        text: "BREAKING NEWS: Scientists discover that drinking water is actually BAD for you!!! 😱 I read this on a website with lots of pop-up ads, so you KNOW it's true! The mainstream media won't report this!!! Share before they delete it!!! Do your own research (but only on sketchy websites)!!!",
        likes: 89,
        comments: [
            { userId: 4, text: "EXACTLY! I've been saying this for years! Only drink Mountain Dew!" },
            { userId: 1, text: "This is misinformation. I'm reporting this." },
            { userId: 10, text: "Of course THEY would want you to think that, Karen! 🐑" }
        ],
        timestamp: Date.now() - 1000 * 60 * 480
    }
];

// Helper Functions
function getUser(userId) {
    return fakeUsers.find(u => u.id === userId);
}

function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);

    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
    return `${Math.floor(seconds / 86400)}d`;
}

function createPostElement(post) {
    const user = getUser(post.userId);
    const postDiv = document.createElement('div');
    postDiv.className = 'post';

    let commentsHTML = '';
    if (post.comments && post.comments.length > 0) {
        commentsHTML = '<div class="post-comments">';
        post.comments.forEach(comment => {
            const commentUser = getUser(comment.userId);
            commentsHTML += `
                <div class="comment">
                    <div class="avatar">${commentUser.avatar}</div>
                    <div class="comment-content">
                        <div class="comment-author">${commentUser.name}</div>
                        <div class="comment-text">${comment.text}</div>
                    </div>
                </div>
            `;
        });
        commentsHTML += '</div>';
    }

    postDiv.innerHTML = `
        <div class="post-header">
            <div class="avatar">${user.avatar}</div>
            <div class="post-author">
                <h3>${user.name}</h3>
                <div class="post-meta">${getTimeAgo(post.timestamp)} · 🌍</div>
            </div>
            <button class="post-options">⋯</button>
        </div>
        <div class="post-content">
            <div class="post-text">${post.text}</div>
            ${post.image ? `<div class="post-image">${post.image}</div>` : ''}
        </div>
        <div class="post-stats">
            <span>👍 ${post.likes} people fell for this</span>
            <span>${post.comments ? post.comments.length : 0} comments</span>
        </div>
        <div class="post-actions">
            <button class="action-btn like-btn" data-post-id="${post.userId}-${post.timestamp}">
                <span class="icon">👍</span>
                <span>Like</span>
            </button>
            <button class="action-btn">
                <span class="icon">💬</span>
                <span>Comment</span>
            </button>
            <button class="action-btn">
                <span class="icon">↗️</span>
                <span>Share</span>
            </button>
        </div>
        ${commentsHTML}
    `;

    return postDiv;
}

function renderPosts() {
    const newsFeed = document.getElementById('news-feed');
    newsFeed.innerHTML = '';

    // Sort posts by timestamp (newest first)
    const sortedPosts = [...fakePosts].sort((a, b) => b.timestamp - a.timestamp);

    sortedPosts.forEach(post => {
        const postElement = createPostElement(post);
        newsFeed.appendChild(postElement);
    });
}

function addLikeListeners() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            this.classList.toggle('liked');
            const icon = this.querySelector('.icon');
            const text = this.querySelector('span:last-child');

            if (this.classList.contains('liked')) {
                icon.textContent = '❤️';
                text.textContent = 'Loved';
            } else {
                icon.textContent = '👍';
                text.textContent = 'Like';
            }
        });
    });
}

// Random post generator
function generateRandomPost() {
    const randomTemplates = [
        {
            userId: 1,
            text: "EXCUSE ME but I ordered my coffee with EXACTLY 2.5 pumps of vanilla and I counted - this has 2.6 pumps! I will be speaking to corporate about this TRAVESTY. ☕😤",
            likes: Math.floor(Math.random() * 20),
            comments: [],
            timestamp: Date.now()
        },
        {
            userId: 2,
            text: "Bros, I just benched pressed my own body weight! (I weigh 140 lbs but still) 💪 Protein shake recipe: 1 scoop protein, 2 raw eggs, 1 entire chicken. Let's get it! 🐔",
            likes: Math.floor(Math.random() * 50),
            comments: [],
            timestamp: Date.now()
        },
        {
            userId: 5,
            text: "🌟 SPECIAL OFFER 🌟 Buy my essential oils starter kit for only $899! It cures everything from headaches to existential dread! 💕 DM me 'SCAM' for more info! #NotMedicalAdvice #BossBabe",
            likes: Math.floor(Math.random() * 5),
            comments: [],
            timestamp: Date.now()
        },
        {
            userId: 7,
            text: "Wow... just wow. I can't believe some people. You know who you are. 😔💔 #Disappointed #DontAskMe",
            likes: Math.floor(Math.random() * 15),
            comments: [],
            timestamp: Date.now()
        },
        {
            userId: 6,
            text: "Update on my toenail situation: It fell off! Here's a detailed description of what it looked like and smelled like. Also, my cat threw up this morning. Anyway, happy Monday everyone! 🤢",
            likes: Math.floor(Math.random() * 3),
            comments: [],
            timestamp: Date.now()
        }
    ];

    return randomTemplates[Math.floor(Math.random() * randomTemplates.length)];
}

// Post creation
function handlePostCreation() {
    const postInput = document.getElementById('post-input');
    const postBtn = document.getElementById('post-btn');

    postBtn.addEventListener('click', () => {
        const text = postInput.value.trim();

        if (text) {
            const newPost = {
                userId: Math.floor(Math.random() * fakeUsers.length) + 1,
                text: text,
                likes: 0,
                comments: [],
                timestamp: Date.now()
            };

            fakePosts.unshift(newPost);
            renderPosts();
            addLikeListeners();
            postInput.value = '';
        } else {
            // If empty, generate a random funny post
            const randomPost = generateRandomPost();
            fakePosts.unshift(randomPost);
            renderPosts();
            addLikeListeners();
        }
    });

    // Allow Enter key to post
    postInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            postBtn.click();
        }
    });
}

// Notification animations
function animateNotifications() {
    const notificationBtn = document.getElementById('notifications-btn');
    const friendsBtn = document.getElementById('friends-btn');

    setInterval(() => {
        const badges = document.querySelectorAll('.badge');
        badges.forEach(badge => {
            badge.style.animation = 'none';
            setTimeout(() => {
                badge.style.animation = 'pulse 0.5s ease';
            }, 10);
        });
    }, 5000);
}

// Add pulse animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// Easter eggs and fun interactions
function addEasterEggs() {
    // Make logo do something fun
    const logo = document.querySelector('.logo');
    let clickCount = 0;

    logo.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
            alert('🎉 Congratulations! You found the secret! The secret is: There is no secret. You just clicked a logo 5 times. 🎉');
            clickCount = 0;
        }
    });

    // Random ad clicks
    document.querySelectorAll('.ad-card').forEach(ad => {
        ad.addEventListener('click', () => {
            const scams = [
                'Congratulations! You are the 1,000,000th visitor! Click here to claim your FREE iPad!*\n\n*Not actually free',
                'Hot singles in your area want to meet you! (They don\'t)',
                'You won\'t BELIEVE what happens next! (Nothing happens)',
                'Doctors HATE this one simple trick! (Doctors are indifferent)',
                'Make $5000 a day from home! (You won\'t)'
            ];
            alert(scams[Math.floor(Math.random() * scams.length)]);
        });
    });
}

// Initialize the app
function init() {
    console.log('🎭 Welcome to Fakebook - Where nothing is real and the points don\'t matter!');

    renderPosts();
    addLikeListeners();
    handlePostCreation();
    animateNotifications();
    addEasterEggs();

    // Update timestamps every minute
    setInterval(() => {
        document.querySelectorAll('.post-meta').forEach((meta, index) => {
            const post = fakePosts[index];
            if (post) {
                meta.textContent = `${getTimeAgo(post.timestamp)} · 🌍`;
            }
        });
    }, 60000);
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
