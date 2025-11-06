import { config } from "./config.js"; // make sure config.js exports your API key

async function textWhatsapp() {
  //define the url and the api key
  const url = `${config.apiwap.baseUrl}/send-message`;
  const apikey = config.apiwap.key;

  if (!apikey) {
    console.error("No API key provided");
    return;//stop the fn here and exit it- without it, the fn would keep running in the code after it
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apikey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phoneNumber: "+254111884025",
        message: "niaje jonte",
        type: "text",
      }),
    });

    // check for network or server issues
    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const response = await res.json();
    console.log("Message sent successfully:", response);
  } catch (error) {
    console.error("Error sending WhatsApp message:", error);
  }
}

// call the function
textWhatsapp();

