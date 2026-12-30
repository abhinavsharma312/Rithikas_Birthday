// ===== PERSONALISE THESE SETTINGS =====
const CONFIG = {
  recipientEmail: "REPLACE_WITH_RECIPIENT_EMAIL@example.com",
  emailjs: {
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"
  }
};
// EmailJS template variables expected: to_email, answer, page_message, submitted_at.
// Configure EmailJS at https://www.emailjs.com/ and restrict the public key to your GitHub Pages domain.

const compliments = [
  "You make ordinary moments feel a little more magical.",
  "Your smile deserves its own little sunbeam.",
  "You are someone's favourite notification. Probably more than one person's.",
  "The world got a little luckier when you arrived.",
  "You have a lovely way of making people feel seen.",
  "Never underestimate how much brightness you bring."
];
const noMessages = [
  "Pakka? 🥺 Ek baar aur soch lo…",
  "Are you sure sure? Like, 100% sure?",
  "Itna jaldi no? My tiny heart needs a recount. 😭",
  "Last chance to change your mind, cutie?",
  "Okay, no pressure. But… pakka? ♡",
  "I respect that. Just checking once more!"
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
    "Here's your secret: you deserve all the good things coming your way. ♡";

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
    ? "YAYYYY! Thank you so much, cutie! Abhinav has just received your confirmation email. Time to prepare… can't let the queen bow down, hehe. 👑"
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
