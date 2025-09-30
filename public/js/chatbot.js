// Import the Vertex AI service from the Firebase configuration module
import { vertexAI } from './firebase-config.js';
import { getGenerativeModel, startChat } from "/__/firebase/10.12.2/firebase-vertex-ai.js";

class ChatBot extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --primary: #08D9D6;
          --accent: #023047;
          --white: #ffffff;
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 1000;
        }

        .chat-toggle-btn {
          background-color: var(--primary);
          color: var(--white);
          border: none;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          font-size: 1.8rem;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          display: flex;
          justify-content: center;
          align-items: center;
          transition: transform 0.2s ease;
        }

        .chat-toggle-btn:hover {
          transform: scale(1.1);
        }

        .chat-window {
          position: absolute;
          bottom: 80px;
          right: 0;
          width: 350px;
          max-height: 500px;
          background: var(--white);
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.15);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          pointer-events: none;
        }

        .chat-window.open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .chat-header {
          background: var(--accent);
          color: var(--white);
          padding: 1rem;
          font-weight: 600;
          text-align: center;
        }

        .chat-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .message {
          padding: 0.6rem 1rem;
          border-radius: 20px;
          max-width: 80%;
          line-height: 1.4;
          white-space: pre-wrap;
        }

        .message.user {
          background-color: var(--primary);
          color: var(--white);
          align-self: flex-end;
          border-bottom-right-radius: 5px;
        }

        .message.bot {
          background-color: #f0f2f5;
          color: #333;
          align-self: flex-start;
          border-bottom-left-radius: 5px;
        }
        
        .message.bot.loading {
            display: flex;
            align-items: center;
        }

        .message.bot.loading span {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: #999;
            margin: 0 2px;
            animation: bounce 1.4s infinite ease-in-out both;
        }

        .message.bot.loading span:nth-child(1) { animation-delay: -0.32s; }
        .message.bot.loading span:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1.0); }
        }

        .chat-input-form {
          display: flex;
          border-top: 1px solid #eee;
        }

        .chat-input {
          flex: 1;
          border: none;
          padding: 1rem;
          font-size: 1rem;
        }

        .chat-input:focus {
          outline: none;
        }

        .chat-send-btn {
          background: var(--primary);
          border: none;
          color: var(--white);
          padding: 0 1.25rem;
          cursor: pointer;
          font-size: 1.2rem;
          transition: background 0.2s ease;
        }

        .chat-send-btn:hover {
          background: #05a09c;
        }
      </style>
      
      <div class="chat-widget">
        <div class="chat-window" id="chat-window">
          <div class="chat-header">AI Assistant</div>
          <div class="chat-messages" id="chat-messages">
            <div class="message bot">Hello! I'm your AI assistant, powered by Gemini. How can I help you with your logistics needs today?</div>
          </div>
          <form class="chat-input-form" id="chat-form">
            <input type="text" class="chat-input" id="chat-input" placeholder="Ask a question...">
            <button type="submit" class="chat-send-btn">&rarr;</button>
          </form>
        </div>
        <button class="chat-toggle-btn" id="chat-toggle">&#9993;</button>
      </div>
    `;

    this.model = null;
    this.chat = null;
    this.isAiInitialized = false; // Flag to track AI initialization
  }

  connectedCallback() {
    const toggleBtn = this.shadowRoot.getElementById('chat-toggle');
    const chatWindow = this.shadowRoot.getElementById('chat-window');
    const chatForm = this.shadowRoot.getElementById('chat-form');
    const chatInput = this.shadowRoot.getElementById('chat-input');

    toggleBtn.addEventListener('click', () => {
      chatWindow.classList.toggle('open');
      // Initialize AI only when the chat window is opened for the first time
      if (chatWindow.classList.contains('open') && !this.isAiInitialized) {
        this.initializeAI();
      }
    });

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const userInput = chatInput.value.trim();
      if (!userInput) return;

      this.addMessage(userInput, 'user');
      chatInput.value = '';

      this.getGenerativeResponse(userInput);
    });
  }

  initializeAI() {
    try {
      console.log("Attempting to initialize Firebase AI...");
      // Get the generative model from the Vertex AI service
      this.model = getGenerativeModel(vertexAI, { model: 'gemini-1.0-pro' });
      console.log("Generative model obtained.");

      // Start a new chat session
      this.chat = this.model.startChat({
        history: [
          {
            role: "user",
            parts: [{ text: "You are a helpful and friendly AI assistant for a website called 'MDLR Logistic Services'. Your purpose is to answer customer questions about the company's services, contact information, and about the company in a concise and friendly manner. The company provides three main services: Local Delivery, Long-Distance Shipping, and Warehousing & Inventory. The contact number is (046) 890 3995 and email is info.mdlrlogistic@gmail.com. Do not make up information you don't have; instead, politely guide the user to the contact page for more complex queries." }]
          },
          {
            role: "model",
            parts: [{ text: "Understood! I am the AI assistant for MDLR Logistic Services. I will answer questions based on the information provided and guide users to the contact page for more detailed inquiries. I'm ready to help!" }]
          }
        ]
      });
      console.log("Chat session started.");

      this.isAiInitialized = true; // Mark AI as initialized

    } catch (error) {
      console.error("Firebase AI Initialization Error:", error);
      this.addMessage("Sorry, I'm having trouble connecting. This might be due to a permissions issue or an invalid API key. Please check the browser console (F12) for a detailed error message.", 'bot');
    }

    if (this.chat) {
      console.log("AI Initialization complete. Chat object is ready.");
    } else {
      console.error("Initialization finished, but the chat object is still not set. The API key might be invalid or not yet provisioned.");
    }
  }

    addMessage(text, type, loading = false) {
    const messagesContainer = this.shadowRoot.getElementById('chat-messages');
    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}`;
    
    if (loading) {
        messageEl.classList.add('loading');
        messageEl.innerHTML = `<span></span><span></span><span></span>`;
    } else {
        messageEl.textContent = text;
    }

    messagesContainer.appendChild(messageEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return messageEl;
  }

  async getGenerativeResponse(userInput) {
    if (!this.chat) {
      this.addMessage("Sorry, the AI is not initialized. Please try again.", 'bot');
      return;
    }
    
    const loadingIndicator = this.addMessage('', 'bot', true);
    const messagesContainer = this.shadowRoot.getElementById('chat-messages');

    try {
      const result = await this.chat.sendMessage(userInput);
      const response = result.response;
      const text = await response.text();
      
      messagesContainer.removeChild(loadingIndicator);
      this.addMessage(text, 'bot');

    } catch (error) {
      console.error("Generative AI Error:", error);
      messagesContainer.removeChild(loadingIndicator);
      this.addMessage("I'm sorry, something went wrong while generating a response. Please try asking in a different way or visit our Contact page for help.", 'bot');
    }
  }
}

// Define the custom element for the chatbot
customElements.define('chat-bot', ChatBot);
