const stories = [
`I have something I want to tell you…

On March 4th, 2026, the first time I saw you on Discord, I thought,
“Hmm… who is this girl? Is she even real? hehe.”
But then you joined the voice room and talked with me…
and I realized, oh… she’s real.

And honestly, I thought you were really cute.
I was already a little interested just from seeing your profile picture 😄`,

`Then on March 6th, 2026,
I saw you alone on Discord, and I was like,
“Should I join… or not?”

In the end, I joined.
We talked a lot that day,
and from that moment, I started to like you more.

I kept thinking,
“Should I go after this girl?”
And since then, we’ve been talking more and more.`,

`Then on March 10th, 2026,
you texted me on Instagram.
At that moment, I thought,
“Hmm… maybe she’s interested in me too.”

That’s when I decided,
“Okay… I’m going to go for her.”

And we got closer and closer…
to the point where it almost felt like we were already a couple.`,

`At first, I wondered…
“Are we moving too fast?”

That’s why I didn’t confess right away.
Instead, I wanted to know you more—
your personality, your habits, everything about you.

And from that…
I realized that you are exactly the person I’ve been looking for.`,

`Thank you for being in this world.
Thank you for meeting me.
Thank you for always trying to understand me.
Thank you for lowering your ego for us.
Thank you for becoming a better person.
And thank you… for loving me.

This is truly one of the best things in my life.`,

`And now… April 4th, 2026…

I want to say this…

Will you be my girlfriend? ❤️`
];

let currentIndex = 0;
let isTyping = false;
let isMuted = false;

const textEl = document.getElementById("text");
const storyEl = document.getElementById("story");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const giftEl = document.querySelector(".gift");
const music = document.getElementById("bgMusic");
const muteToggle = document.getElementById("muteToggle");

const choiceDiv = document.getElementById("choice");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

/* Hidden awal */
choiceDiv.style.display = "none";

/* Typing */
function typeText(text, i = 0) {
  isTyping = true;

  if (i < text.length) {
    storyEl.innerHTML += text.charAt(i);
    setTimeout(() => typeText(text, i + 1), 25);
  } else {
    isTyping = false;

    if (currentIndex === stories.length - 1) {
      setTimeout(() => {
        nextBtn.style.display = "none";
        choiceDiv.style.display = "flex";
      }, 500);
    }
  }
}

/* Start */
startBtn.addEventListener("click", () => {
  textEl.style.display = "none";
  startBtn.classList.add("hidden");
  storyEl.classList.remove("hidden");
  nextBtn.classList.remove("hidden");

  if (giftEl) giftEl.style.display = "none";

  music.play().catch(() => {});

  storyEl.innerHTML = "";
  typeText(stories[currentIndex]);
});

/* Next */
nextBtn.addEventListener("click", () => {
  if (isTyping) return;

  currentIndex++;

  if (currentIndex < stories.length) {
    storyEl.innerHTML = "";
    typeText(stories[currentIndex]);
  }
});

/* YES / NO LOGIC */
let noClickCount = 0;

noBtn.addEventListener("click", () => {
  if (noClickCount >= 5) return;

  noClickCount++;

  const noScale = 1 - (noClickCount * 0.15);
  noBtn.style.transform = `scale(${noScale})`;

  const yesScale = 1 + (noClickCount * 0.2);
  yesBtn.style.transform = `scale(${yesScale})`;

  if (noClickCount === 5) {
    noBtn.style.display = "none";
  }
});

yesBtn.addEventListener("click", () => {
  storyEl.innerHTML = `
    <div style="text-align:center">
      <p>Yeeey! Now you're officially mine ❤️</p>
      <img src="yaun.png" alt="yaun" style="width:250px; margin:8px 0; border-radius:12px;">      
      <h2>I LOVE YOU SAYANGGGG 💖</h2>
    </div>
  `;
  choiceDiv.style.display = "none";
});

/* Mute */
muteToggle.addEventListener("click", () => {
  isMuted = !isMuted;
  music.muted = isMuted;
  muteToggle.src = isMuted ? "mute.png" : "unmute.png";
});

/* Nama berubah */
const nameEl = document.getElementById("name");
const names = ["Xuyaun", "FaaFaa", "Rothana"];
let nameIndex = 0;

setInterval(() => {
  nameEl.style.opacity = 0;

  setTimeout(() => {
    nameIndex = (nameIndex + 1) % names.length;
    nameEl.innerText = names[nameIndex];
    nameEl.style.opacity = 1;
  }, 300);

}, 2000);