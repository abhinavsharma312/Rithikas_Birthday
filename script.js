// ===== PERSONALISE THESE SETTINGS =====
// ===== PERSONALISE THESE SETTINGS =====
const CONFIG = {
  recipientEmail: "mehoonabhinav@gmail.com",
  emailjs: {
    publicKey: "Rqhc5MjiM8bLHgM69",
    serviceId: "service_zh3yjbt",
    templateId: "template_pjo6s3o"
  }
};
// EmailJS template variables expected: to_email, answer, page_message, submitted_at.
// Configure EmailJS at https://www.emailjs.com/ and restrict the public key to your GitHub Pages domain.


const compliments = [
  "You're proof that magic doesn't always need a wand.",
  "You make even the most ordinary days feel like a favourite memory.",
  "You're a lovely plot twist in this otherwise ordinary story.",
  "Somewhere between Hogwarts and reality, you became my favourite kind of magic.",
  "You have a way of becoming someone's favourite part of the day.",
  "If life were a sitcom, your scenes would always be my favourites.",
  "Some people are sunshine. You're the whole golden hour.",
  "You make being around you feel like the easiest thing in the world.",
  "You're my kind of person. The kind I'd save a seat for at Central Perk.",
  "Your smile is honestly one of my favourite things.",
  "Not all magic happens at Hogwarts. Some of it just smiles at you.",
  "I hope life gives you as many reasons to smile as you unknowingly give others.",
  "I'd happily sit through 10 seasons of life's nonsense with your company.",
  "You have a little magic in the way you exist.",
  "If I had a Patronus, it would probably be the feeling of seeing you smile.",
  "You make even the boring episodes worth sticking around for.",
  "You make the world feel a little softer."
];

const noMessages = [
  "Pakka bhai? 🥺",
  "Are you sure sure like 100% sure?",
  "Hellna bruh this shit cannot be real 😭",
  "Dekh lo bhai matlab jaisa bhi thik lage",
  "Okay, no pressure. But still bhai pakka? ♡",
  "Allowed nahi hai crID Eqhub remember Jaihanuman3$"
];
let noCount = 0;
const $ = id => document.getElementById(id);

function confetti(amount=90){
  const colors=["#e9a6bd","#f6d58c","#c9b4e8","#fff0f5","#d88da9"];
  for(let i=0;i<amount;i++){
    const bit=document.createElement("i");bit.className="confetti";
    bit.style.left=Math.random()*100+"vw";bit.style.background=colors[i%colors.length];
    bit.style.animationDelay=(Math.random()*.7)+"s";bit.style.transform=`rotate(${Math.random()*360}deg)`;
    document.body.appendChild(bit);setTimeout(()=>bit.remove(),3600);
  }
}

// Photo lightbox
document.querySelectorAll(".photo-card").forEach(card=>card.addEventListener("click",()=>{
  $("lightboxImage").src=card.querySelector("img").src;
  $("lightboxCaption").textContent=card.dataset.caption;
  $("lightbox").classList.add("open");
}));
function closeLightbox(){$("lightbox").classList.remove("open")}
$("closeLightbox").addEventListener("click",closeLightbox);
$("lightbox").addEventListener("click",e=>{if(e.target===$("lightbox"))closeLightbox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});

// Background music: browsers require a user gesture before playback.

// Background music controls
const music = $("bgMusic");
const musicButton = $("musicToggle");
const musicLabel = musicButton.querySelector("span");

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
    } catch (error) {
      musicLabel.textContent = "Music unavailable";
      console.error("Music playback failed:", error);
    }
  } else {
    music.pause();
  }
});

music.addEventListener("play", () => {
  musicLabel.textContent = "Music on";
});

music.addEventListener("pause", () => {
  musicLabel.textContent = "Music off";
});

music.addEventListener("error", () => {
  musicLabel.textContent = "Music unavailable";
});

$("complimentBtn").addEventListener("click",()=>{
  const next=compliments[Math.floor(Math.random()*compliments.length)];
  $("compliment").textContent=next;
});
$("bouquetBtn").addEventListener("click",()=>{
  document.querySelector(".bouquet").classList.toggle("bloom");
  $("bouquetMessage").textContent="A little flower delivery, with extra affection. 🌷";
});


$("secretBtn").addEventListener("click", () => {
  const secretMessage = $("secretMessage");
  const voiceSection = $("voice-note");

  if (!voiceSection) {
    console.error("Voice-note section not found. Check its HTML ID.");
    return;
  }

  secretMessage.textContent =
    "Maybe in someones eyes you are their light and in someones, maybe just a source of illumination? In mine toh, as always Deviji ♡";

  voiceSection.hidden = false;

  confetti(22);

  setTimeout(() => {
    voiceSection.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 500);
});


$("celebrateBtn").addEventListener("click",()=>{
  $("wishMessage").textContent="Wish made! May this year surprise you beautifully. ✨";
  confetti(110);
});

// Email response. If EmailJS isn't configured, the page still displays the selected response
// and clearly tells the visitor that delivery is not active yet.
async function sendResponse(answer){
  const message = answer==="Yes"
    ? "Babu acceptance nahi aa rahi but still cutie i set up an email template so that when you click on Yes i get a notification, also lets discuss the timings then once you're back? prepare karna padega can't let the queen bow down who's the prettiest the baddest the cutest senorita maria te quiero te quiero, hehe. 👑"
    : noMessages[noCount % noMessages.length];
  $("responseMessage").textContent=message;
  if(answer==="Yes") confetti(130);
  if(answer==="No"){noCount++;return}
  const cfg=CONFIG.emailjs;
  const ready=cfg.publicKey.startsWith("YOUR_")||cfg.serviceId.startsWith("YOUR_")||cfg.templateId.startsWith("YOUR_")||CONFIG.recipientEmail.startsWith("REPLACE_");
  if(ready){
    $("responseMessage").textContent += " (Email sending still needs to be configured by Abhinav.)";
    return;
  }
  try{
    emailjs.init({publicKey:cfg.publicKey});
    await emailjs.send(cfg.serviceId,cfg.templateId,{
      to_email:CONFIG.recipientEmail,
      answer:"Yes",
      page_message:"The birthday website visitor clicked Yes.",
      submitted_at:new Date().toLocaleString()
    });
  }catch(err){
    console.error("EmailJS send failed:",err);
    $("responseMessage").textContent="YAYYYY! Your yes is on the screen, but the email couldn't be sent just now. Please let Abhinav know directly. ♡";
  }
}
$("yesBtn").addEventListener("click",()=>sendResponse("Yes"));
$("noBtn").addEventListener("click",()=>sendResponse("No"));
