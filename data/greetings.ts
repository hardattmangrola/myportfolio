export interface Greeting {
  text: string;
  lang: string;
  label: string;
}

export const GREETINGS: Greeting[] = [
  { text: "Hello", lang: "en", label: "English" },
  { text: "नमस्ते", lang: "hi", label: "Hindi" },
  { text: "Bonjour", lang: "fr", label: "French" },
  { text: "Hola", lang: "es", label: "Spanish" },
  { text: "Ciao", lang: "it", label: "Italian" },
  { text: "こんにちは", lang: "ja", label: "Japanese" },
  { text: "안녕하세요", lang: "ko", label: "Korean" },
  { text: "你好", lang: "zh", label: "Chinese" },
  { text: "مرحباً", lang: "ar", label: "Arabic" },
  { text: "Olá", lang: "pt", label: "Portuguese" },
  { text: "Hallo", lang: "de", label: "German" },
  { text: "Привет", lang: "ru", label: "Russian" },
  { text: "Sawubona", lang: "zu", label: "Zulu" },
  { text: "Vanakkam", lang: "ta", label: "Tamil" },
  { text: "Kem Cho", lang: "gu", label: "Gujarati" },
];
