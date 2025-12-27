
// /* Icons */
// lucide.createIcons();

// /* Avatar */
// const botAvatar =
//   localStorage.getItem("avatar") || "assets/avatars/a1.png";
// document.getElementById("avatar-img").src = botAvatar;

// /* Voice */
// let isSpeaking = true;
// function speak(text) {
//   if (!isSpeaking) return;
//   const utter = new SpeechSynthesisUtterance(text);
//   utter.rate = 0.95;
//   speechSynthesis.speak(utter);
// }

// /* Toggle voice */
// document.getElementById("toggle-voice").onclick = () => {
//   isSpeaking = !isSpeaking;
// };

// /* Emergency */
// function triggerEmergency() {
//   window.location.href = "emergency.html";
// }

// /* 🎞 Background Video Playlist (UNCHANGED) */
// const videoList = [
//   "assets/videos/anxiety.mp4",
//   "assets/videos/calm.mp4",
//   "assets/videos/crisis.mp4",
//   "assets/videos/happiness.mp4",
//   "assets/videos/neutral.mp4",
//   "assets/videos/sadness.mp4"
// ];

// const videoA = document.getElementById("videoA");
// const videoB = document.getElementById("videoB");

// let activeVideo = videoA;
// let inactiveVideo = videoB;
// let index = 0;

// activeVideo.src = videoList[index];
// activeVideo.play();
// activeVideo.onended = playNext;

// function playNext() {
//   index = (index + 1) % videoList.length;
//   inactiveVideo.src = videoList[index];
//   inactiveVideo.play();

//   inactiveVideo.classList.replace("opacity-0", "opacity-100");
//   activeVideo.classList.replace("opacity-100", "opacity-0");

//   setTimeout(async () => {
//   try {
//     const res = await fetch("http://localhost:3000/chat", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ message: text })
//     });

//     const data = await res.json();
//     const reply = data.reply;

//     addMessage(reply, "bot");
//     speak(reply);
//   } catch (e) {
//     addMessage(
//       "I’m here with you. Tell me more whenever you’re ready.",
//       "bot"
//     );
//   }
// }, 700);

// }

// /* Chat Elements */
// const form = document.getElementById("chat-form");
// const input = document.getElementById("user-input");
// const messages = document.getElementById("messages");

// /* Add message */
// function addMessage(text, role) {
//   const wrap = document.createElement("div");
//   wrap.className = `flex items-end gap-3 ${
//     role === "user" ? "justify-end" : "justify-start"
//   }`;

//   if (role === "bot") {
//     wrap.innerHTML = `
//       <img src="${botAvatar}" class="w-9 h-9 rounded-full shadow">
//       <div class="max-w-[75%] bg-slate-100 px-5 py-4 rounded-3xl rounded-bl-none text-slate-700 shadow-sm">
//         ${text}
//       </div>`;
//   } else {
//     wrap.innerHTML = `
//       <div class="max-w-[75%] bg-teal-600 text-white px-5 py-4 rounded-3xl rounded-br-none shadow-md">
//         ${text}
//       </div>`;
//   }

//   messages.appendChild(wrap);
//   messages.scrollTop = messages.scrollHeight;
// }

// /* Welcome message */
// window.addEventListener("load", () => {
//   const welcome =
//     "Hi, I’m SafeHaven 🌿\n\nI’m here to listen and support you. You can talk to me about anything you’re feeling.";
//   setTimeout(() => {
//     addMessage(welcome, "bot");
//     speak(welcome);
//   }, 600);
// });

// /* Local chatbot brain */
// function getLocalResponse(message) {
//   const msg = message.toLowerCase();

//   if (msg.includes("lonely") || msg.includes("alone"))
//     return "I’m really glad you told me. Feeling lonely can hurt deeply, but you don’t have to face it alone.";

//   if (msg.includes("sad") || msg.includes("down"))
//     return "That sounds really heavy. It’s okay to feel this way. I’m here with you.";

//   if (msg.includes("anxious") || msg.includes("panic"))
//     return "Anxiety can feel overwhelming. Try taking one slow breath with me right now.";

//   if (msg.includes("help"))
//     return "You did the right thing by reaching out. You’re not weak for needing support.";

//   return "I’m listening. You can tell me more whenever you’re ready.";
// }

// /* Chat submit */
// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const text = input.value.trim();
//   if (!text) return;

//   addMessage(text, "user");
//   input.value = "";

//   setTimeout(() => {
//     const reply = getLocalResponse(text);
//     addMessage(reply, "bot");
//     speak(reply);
//   }, 700);
// });
