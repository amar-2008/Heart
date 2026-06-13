import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API securely on the server side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("Warning: GEMINI_API_KEY is not defined. AI letters won't be generated.");
}

// Ensure error response helper
function sendError(res: express.Response, message: string, status = 500) {
  res.status(status).json({ error: message });
}

// API: Generate a personalized love letter/poem using Gemini
app.post("/api/gemini/letter", async (req, res) => {
  if (!ai) {
    return sendError(res, "Gemini API is not configured on this server.", 503);
  }

  const { theme, senderName, receiverName, details, tone } = req.body;

  if (!receiverName) {
    return sendError(res, "Receiver name is required.", 400);
  }

  const moodDescription = tone || "رومانسي دافئ ممتن لشخص غالي";
  const userDetailsPrompt = details ? `معلومات خاصة لإضافتها في الرسالة بذكاء: ${details}` : "";

  const prompt = `
  قم بكتابة رسالة حب وغرام وعاطفة دافئة ومؤثرة باللغة العربية الفصحى الجميلة أو بلهجة دافئة لطيفة حسب الاقتضاء.
  المرسل: ${senderName || "حبيبكِ المخلص"}
  المستقبل: ${receiverName}
  نوع الرسالة أو الموضوع: ${theme || "رسالة حب دافئة تعبر عن الشوق برغم بعد المسافات"}
  نبرة العاطفة: ${moodDescription}
  ${userDetailsPrompt}

  شروط الكتابة:
  - يجب أن تكون الرسالة بليغة، تلامس القلب، كأنها مغسولة بماء الذهب والورد.
  - تجنب الكلمات المكررة، واستخدم استعارات أدبية غاية في النعومة والجمال تناسب الفتيات.
  - أضف بيتاً شاعرياً لطيفاً في منتصف الرسالة للتعبير عن لوعة الشوق والمسافة والارتباط القلبي.
  - قسمها لفقرات واضحة وجميلة مع خاتمة شاعرية.
  - أرجع الرسالة بالكامل على هيئة نص منسق وخالي من أي نصوص تفسيرية أو علامات ماركداون معقدة، فقط فواصل أسطر طبيعية وفقرات مريحة للعين.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "أنت كاتب وشاعر رومانسي خبير، تكتب أرقى وأعذب رسائل الحب والوجدان لمن يعيشون علاقات حب بعيدة المسافات لإسعاد قلوبهم وتقريبها."
      }
    });

    res.json({ letter: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    sendError(res, error?.message || "حدث خطأ أثناء توليد الرسالة الشاعرية.");
  }
});

// API: Generate a short cute romantic daily compliment or romantic advice
app.post("/api/gemini/compliment", async (req, res) => {
  if (!ai) {
    return sendError(res, "Gemini API is not configured on this server.", 503);
  }

  const { language = "arabic" } = req.body;

  const prompt = `
  تخيل أنك صديق رومانسي طريف ولطيف للغاية، ولديك صندوق كلام حلو غامض.
  اكتب عبارة غزل أوcompliment قصيرة جداً (سطر واحد إلى سطرين على الأكثر) باللغة العربية الفصحى أو بلهجة مصرية أو شامية دافئة لطيفة وجذابة لتهديها الفتاة تسر خاطرها وتصنع يومها.
  - يمكن أن تتحدث عن جمال عينيها، صبرها، رقتها، أن روحها تضيء المسافات، أو أن غيابها ليس إلا تحضير للقاء أجمل.
  - اجعلها طريفة أو دافئة أو تبث التفاؤل والبهجة.
  - لا تضع علامات تنصيص زائدة أو مقدمات، ارجع القول العاطفي العذب مباشرةً.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "أنت تبث السعادة والراحة والسرور بكلمات حب مقتضبة وجميلة جداً تسعد الفتيات."
      }
    });

    res.json({ compliment: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    sendError(res, error?.message || "أنتِ جميلة بكل تفاصيلك حتى وإن تعذر اللسان.");
  }
});

// Vite & Server Startup Integration
async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Hearts Bridge Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
