import { AI_KNOWLEDGE_BASE } from '../data/aiKnowledgeBase';

// Simple in-memory session rate limiter (max 10 messages per minute)
const MAX_REQUESTS_PER_MIN = 10;
let requestTimestamps = [];

export async function sendChatMessage(userMessage, conversationHistory = []) {
  const now = Date.now();
  requestTimestamps = requestTimestamps.filter((t) => now - t < 60000);

  if (requestTimestamps.length >= MAX_REQUESTS_PER_MIN) {
    return {
      success: false,
      reply: "Rate limit reached (max 10 queries/min). Please wait a few seconds before asking another question!"
    };
  }

  requestTimestamps.push(now);

  // Attempt 1: Call Vercel Serverless Function `/api/chat`
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        history: conversationHistory
      })
    });

    if (res.ok) {
      const data = await res.json();
      if (data.reply) {
        return { success: true, reply: data.reply };
      }
    }
  } catch (err) {
    console.log('/api/chat endpoint not reachable, switching to client engine');
  }

  // Attempt 2: Direct Gemini Client Call if VITE_GEMINI_API_KEY is present
  const clientKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (clientKey) {
    try {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${clientKey}`;
      const contents = [
        {
          role: 'user',
          parts: [{ text: `SYSTEM INSTRUCTION:\n${AI_KNOWLEDGE_BASE.systemPrompt}\n\nUser Question: ${userMessage}` }]
        }
      ];

      const res = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
      });

      if (res.ok) {
        const data = await res.json();
        const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) {
          return { success: true, reply: replyText.trim() };
        }
      }
    } catch (err) {
      console.log('Client Gemini call failed, falling back to local knowledge engine');
    }
  }

  // Attempt 3: Smart Local Offline Knowledge Engine (Guarantees Instant 100% Reliability)
  return {
    success: true,
    reply: getLocalSmartAnswer(userMessage)
  };
}

function getLocalSmartAnswer(userQuery) {
  const q = userQuery.toLowerCase();

  if (q.includes('aptly') || q.includes('ats') || q.includes('talent')) {
    return "**Aptly.AI** is a solo-built skill-based ATS using React 19, Vite, Node.js, Express 5, MongoDB Atlas, and Gemini 2.5 Flash that scores candidates on skills, experience, domain and education, shows what to improve, and falls back to a labeled keyword matcher if the AI is unavailable. Live at [aptly-zeta.vercel.app](https://aptly-zeta.vercel.app) · [GitHub](https://github.com/ayush-3945/Aptly).";
  }
  if (q.includes('skill') || q.includes('strongest')) {
    return "My core stack is **React, Node.js, Express, MongoDB**, along with **Socket.io** and **Google Gemini** where AI actually helps!";
  }
  if (q.includes('coaldarpan') || q.includes('coal')) {
    return "**CoalDarpan** is an AI-assisted compliance and incident reporting PWA for coal mining operations (team project: The Bootloaders). I built the Gemini triage, Socket.io alerts, offline sync, and JWT/RBAC. Check it out at [coaldarpan.vercel.app](https://coaldarpan.vercel.app)!";
  }
  if (q.includes('cartify') || q.includes('ecommerce') || q.includes('e-commerce') || q.includes('shop')) {
    return "**Cartify** is a solo-built full-stack MERN e-commerce store with OTP login, coupons, PDF invoices, an admin analytics dashboard, and 520+ seeded products. Live at [cartify-mern-ruddy.vercel.app](https://cartify-mern-ruddy.vercel.app)!";
  }
  if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('abes') || q.includes('degree')) {
    return "I'm a **B.Tech CSE student at ABES Engineering College**, Ghaziabad (2024-2028). My core coursework includes DSA, OOP, OS, DBMS, and Computer Networks, and I also completed the **IBM PBEL Web & Mobile Development** program.";
  }
  if (q.includes('outside') || q.includes('hobby') || q.includes('hobbies') || q.includes('music') || q.includes('free time')) {
    return "Outside coding, I love listening to **Synthwave & R&B** (huge fan of *The Weeknd*) and **Desi Hip Hop** (*KR$NA & Seedhe Maut*). I'm also deeply inspired by **Cristiano Ronaldo's** work ethic and **Marcus Aurelius'** Stoic philosophy!";
  }
  if (q.includes('prefer') || q.includes('stack') || q.includes('why')) {
    return "I build full-stack web apps with **React, Node.js, Express, MongoDB**, **Socket.io**, and **Gemini** where AI actually helps.";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('reach')) {
    return "You can reach me directly via email at **ayushpandey23042006@gmail.com**, connect on LinkedIn at [linkedin.com/in/ayush-kumar-pandey-a6880532b](https://linkedin.com/in/ayush-kumar-pandey-a6880532b), or check my code on GitHub at [github.com/ayush-3945](https://github.com/ayush-3945)!";
  }
  if (q.includes('challenge') || q.includes('technical challenge') || q.includes('problem') || q.includes('timeout') || q.includes('rate limit')) {
    return "Two engineering problems I worked on: In **Aptly.AI**, I paired Gemini 2.5 Flash scoring with a labeled keyword-matcher fallback when AI is unavailable. In **CoalDarpan**, I built Gemini triage, Socket.io alerts, offline sync, and JWT/RBAC for mining operations.";
  }
  if (q.includes('hire') || q.includes('available') || q.includes('job') || q.includes('internship') || q.includes('role')) {
    return "Yes! I'm **open to SDE internships** and full-stack development opportunities. Feel free to email me at ayushpandey23042006@gmail.com!";
  }

  return "I'm Ayush Kumar Pandey, a Full Stack Developer! Feel free to ask me about my projects (**CoalDarpan**, **Aptly.AI**, **Cartify**), tech stack, education, or SDE internship availability.";
}
