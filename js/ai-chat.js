// ============================================
// AI CHAT MODULE
// Supports Gemini API for physics explanations
// ============================================

class AIChat {
  constructor(containerId, simulationContext) {
    this.container = document.getElementById(containerId);
    this.context = simulationContext || '';
    this.messages = [];
    this.apiKey = localStorage.getItem('ai_api_key') || '';
    this.provider = localStorage.getItem('ai_provider') || 'gemini';
    this.isLoading = false;

    if (this.container) {
      this.init();
    }
  }

  init() {
    this.renderChat();
    this.bindEvents();
  }

  renderChat() {
    const hasKey = !!this.apiKey;

    this.container.innerHTML = `
      <div class="ai-chat-container">
        ${hasKey ? `
          <div class="ai-status">
            <span class="status-dot"></span>
            <span>AI Assistant Active (${this.provider === 'gemini' ? 'Gemini' : 'GPT'})</span>
            <button onclick="aiChat.showSetup()" style="margin-left:auto;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.75rem;">⚙️</button>
          </div>
        ` : ''}

        <div class="ai-chat-messages" id="ai-messages">
          ${!hasKey ? this.renderSetup() : this.renderWelcome()}
        </div>

        <div class="quick-questions" id="quick-questions">
          ${this.renderQuickQuestions()}
        </div>

        <div class="ai-chat-input">
          <input type="text" id="ai-input" placeholder="Ask about this concept..." ${!hasKey ? 'disabled' : ''}>
          <button class="ai-chat-send" id="ai-send" ${!hasKey ? 'disabled' : ''}>➤</button>
        </div>
      </div>
    `;
  }

  renderSetup() {
    return `
      <div class="ai-setup" id="ai-setup-panel">
        <div style="font-size:2.5rem;margin-bottom:12px;">🤖</div>
        <h3 style="font-family:var(--font-display);font-size:0.95rem;color:var(--purple);margin-bottom:8px;letter-spacing:1px;">AI PHYSICS TUTOR</h3>
        <p>Connect your AI API to get intelligent explanations, solve problems, and understand concepts deeply.</p>
        <div class="api-input-group">
          <select id="ai-provider-select">
            <option value="gemini" ${this.provider === 'gemini' ? 'selected' : ''}>Google Gemini</option>
            <option value="openai" ${this.provider === 'openai' ? 'selected' : ''}>OpenAI GPT</option>
          </select>
          <input type="text" id="ai-key-input" placeholder="Enter your API key..." value="${this.apiKey}">
          <button class="btn btn-purple btn-sm ai-key-save w-full" onclick="aiChat.saveKey()">🔗 Connect AI</button>
        </div>
      </div>
    `;
  }

  renderWelcome() {
    return `
      <div class="chat-message ai">
        <div class="chat-avatar">🤖</div>
        <div class="chat-bubble">
          Hi! I'm your AI Physics Tutor. I can help you understand <strong>${this.context}</strong>. Ask me anything about the theory, formulas, or try the quick questions below!
        </div>
      </div>
    `;
  }

  renderQuickQuestions() {
    const questions = this.getQuickQuestions();
    return questions.map(q => `
      <button class="quick-q-btn" onclick="aiChat.askQuestion('${q.replace(/'/g, "\\'")}')">${q}</button>
    `).join('');
  }

  getQuickQuestions() {
    const defaultQuestions = [
      'Explain the key formula used here',
      'What are the real-world applications?',
      'Give me a simple analogy for this concept'
    ];

    if (this.context.toLowerCase().includes('tunnel')) {
      return [
        'How does quantum tunnelling work?',
        'Why can particles pass through barriers?',
        'What is the tunnelling probability formula?'
      ];
    } else if (this.context.toLowerCase().includes('particle in') || this.context.toLowerCase().includes('box')) {
      return [
        'Why is energy quantized in a box?',
        'What do the wave functions represent?',
        'What is zero-point energy?'
      ];
    } else if (this.context.toLowerCase().includes('pn') || this.context.toLowerCase().includes('junction') || this.context.toLowerCase().includes('diode')) {
      return [
        'How does a PN junction work?',
        'What is the depletion region?',
        'Explain forward and reverse bias'
      ];
    } else if (this.context.toLowerCase().includes('band') || this.context.toLowerCase().includes('semiconductor')) {
      return [
        'How do energy bands form in solids?',
        'What makes a semiconductor different?',
        'What is the band gap?'
      ];
    } else if (this.context.toLowerCase().includes('fermi')) {
      return [
        'What is the Fermi-Dirac distribution?',
        'What happens at absolute zero?',
        'How does temperature affect occupation?'
      ];
    } else if (this.context.toLowerCase().includes('qubit') || this.context.toLowerCase().includes('quantum gate') || this.context.toLowerCase().includes('quantum computing')) {
      return [
        'How is a qubit different from a classical bit?',
        'What is superposition in quantum computing?',
        'How do quantum gates transform qubits?'
      ];
    } else if (this.context.toLowerCase().includes('broglie') || this.context.toLowerCase().includes('wave-particle')) {
      return [
        'What is de Broglie wavelength?',
        'Does everything have a wavelength?',
        'What is wave-particle duality?'
      ];
    } else if (this.context.toLowerCase().includes('solar') || this.context.toLowerCase().includes('cell')) {
      return [
        'How does a solar cell convert light to electricity?',
        'What are IV characteristics?',
        'What factors affect solar cell efficiency?'
      ];
    }

    return defaultQuestions;
  }

  bindEvents() {
    const input = document.getElementById('ai-input');
    const send = document.getElementById('ai-send');

    if (input) {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !this.isLoading) {
          this.sendMessage(input.value);
        }
      });
    }

    if (send) {
      send.addEventListener('click', () => {
        const input = document.getElementById('ai-input');
        if (input && !this.isLoading) {
          this.sendMessage(input.value);
        }
      });
    }
  }

  showSetup() {
    const messagesDiv = document.getElementById('ai-messages');
    if (messagesDiv) {
      messagesDiv.innerHTML = this.renderSetup();
    }
  }

  saveKey() {
    const keyInput = document.getElementById('ai-key-input');
    const providerSelect = document.getElementById('ai-provider-select');

    if (keyInput && keyInput.value.trim()) {
      this.apiKey = keyInput.value.trim();
      this.provider = providerSelect ? providerSelect.value : 'gemini';
      localStorage.setItem('ai_api_key', this.apiKey);
      localStorage.setItem('ai_provider', this.provider);
      this.renderChat();
      this.bindEvents();
    }
  }

  async askQuestion(question) {
    this.sendMessage(question);
  }

  async sendMessage(text) {
    if (!text.trim() || this.isLoading) return;

    const input = document.getElementById('ai-input');
    if (input) input.value = '';

    // Hide quick questions
    const quickQ = document.getElementById('quick-questions');
    if (quickQ) quickQ.style.display = 'none';

    // Add user message
    this.addMessage('user', text);

    // Show typing indicator
    this.isLoading = true;
    this.addTypingIndicator();

    try {
      const response = await this.callAI(text);
      this.removeTypingIndicator();
      this.addMessage('ai', response);
    } catch (error) {
      this.removeTypingIndicator();
      this.addMessage('ai', `⚠️ Error: ${error.message}. Please check your API key and try again.`);
    }

    this.isLoading = false;
  }

  async callAI(userMessage) {
    const systemPrompt = `You are a Physics tutor AI assistant embedded in an interactive physics simulation website. The student is currently studying: "${this.context}". 

Your role:
- Explain physics concepts clearly and concisely
- Use mathematical formulas when relevant (wrap in backticks for monospace)
- Relate concepts to the simulation they're currently using
- Keep responses focused and educational
- Use analogies to make complex concepts understandable
- Be encouraging and supportive

Keep responses concise (2-4 paragraphs max) unless the student asks for detailed derivations. Use simple language suitable for a first-year engineering student.`;

    if (this.provider === 'gemini') {
      return await this.callGemini(systemPrompt, userMessage);
    } else {
      return await this.callOpenAI(systemPrompt, userMessage);
    }
  }

  async callGemini(systemPrompt, userMessage) {
    const conversationHistory = this.messages.slice(-6).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [...conversationHistory, { role: 'user', parts: [{ text: userMessage }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          }
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error (${response.status})`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
  }

  async callOpenAI(systemPrompt, userMessage) {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...this.messages.slice(-6).map(m => ({
        role: m.role,
        content: m.content
      })),
      { role: 'user', content: userMessage }
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 1024
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error (${response.status})`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response generated.';
  }

  addMessage(role, content) {
    this.messages.push({ role, content });

    const messagesDiv = document.getElementById('ai-messages');
    if (!messagesDiv) return;

    const msgEl = document.createElement('div');
    msgEl.className = `chat-message ${role === 'user' ? 'user' : 'ai'}`;

    // Process content for display (simple markdown)
    const processedContent = this.processContent(content);

    msgEl.innerHTML = `
      <div class="chat-avatar">${role === 'user' ? '👤' : '🤖'}</div>
      <div class="chat-bubble">${processedContent}</div>
    `;

    messagesDiv.appendChild(msgEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  processContent(text) {
    // Convert **bold** to <strong>
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Convert `code` to <code class="formula">
    text = text.replace(/`([^`]+)`/g, '<code class="formula" style="display:inline;padding:2px 6px;margin:0;">$1</code>');
    // Convert newlines to <br>
    text = text.replace(/\n/g, '<br>');
    return text;
  }

  addTypingIndicator() {
    const messagesDiv = document.getElementById('ai-messages');
    if (!messagesDiv) return;

    const typing = document.createElement('div');
    typing.className = 'chat-message ai';
    typing.id = 'typing-indicator';
    typing.innerHTML = `
      <div class="chat-avatar">🤖</div>
      <div class="chat-bubble">
        <div class="typing-indicator">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
      </div>
    `;
    messagesDiv.appendChild(typing);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  removeTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
  }
}

// Global instance will be created per simulation page
let aiChat = null;
