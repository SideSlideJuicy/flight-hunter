import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  console.log("Lähetetään pyyntö Geminille...");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: "Kerro yhdellä lauseella, mikä on tekoälyagentti.",
    });

    console.log("Geminin vastaus:");
    console.log(response.text);
  } catch (error) {
    console.error("Gemini-virhe:");
    console.error(error);
  }
}

main();