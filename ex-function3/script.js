function sendMessage(message, sender, receiver) {
  console.log(`From: ${sender} | To: ${receiver} | Message: ${message}`);
}

sendMessage("Je te rends visite la semaine prochaine", "Marc", "Linda");
sendMessage("Super, on se voit mardi !", "Linda", "Marc");

const contactName = "Jean";
const myName = "Ada";
const myMessage = "Je t'apprends à coder tes premières fonctions";

sendMessage(myMessage, myName, contactName);
