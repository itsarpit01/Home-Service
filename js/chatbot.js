/* ========================================
   CHATBOT FUNCTIONALITY
   ======================================== */

class Chatbot {
    constructor() {
        this.button = document.querySelector('.chatbot-button');
        this.window = document.querySelector('.chatbot-window');
        this.messagesContainer = document.querySelector('.chatbot-messages');
        this.input = document.querySelector('.chatbot-input');
        this.sendButton = document.querySelector('.chatbot-send');
        this.closeButton = document.querySelector('.chatbot-close');

        this.responses = {
            'hello': 'Hello! Welcome to Home Services. How can I help you today?',
            'hi': 'Hi there! Need any home services? I\'m here to assist!',
            'help': 'I can help you with:\n• Finding services\n• Booking appointments\n• Pricing information\n• Provider details\n• General inquiries',
            'services': 'We offer various services including:\n• Plumbing\n• Electrical\n• Cleaning\n• Carpentry\n• Painting\n• And many more!',
            'pricing': 'Pricing varies by service. Please visit our Pricing page for detailed information or contact us directly.',
            'booking': 'To book a service:\n1. Go to Book Service page\n2. Select your service\n3. Choose a provider\n4. Pick a date and time\n5. Confirm booking',
            'providers': 'You can view all our service providers on the Service Providers page. Filter by category or search by name!',
            'contact': 'You can reach us at:\n• Phone: 1-800-HOME-SVC\n• Email: support@homeservices.com\n• Visit our Contact page for more options',
            'hours': 'We are available 24/7 for emergencies and 9 AM to 8 PM for regular bookings.',
            'payment': 'We accept all major credit cards, debit cards, digital wallets, and bank transfers.',
            'cancellation': 'You can cancel a booking up to 24 hours before the scheduled time for a full refund.',
            'emergency': 'For emergencies, please call our emergency hotline: 1-800-EMERGENCY',
            'review': 'We\'d love to hear your feedback! Please visit our Testimonials page to leave a review.',
            'guarantee': 'We guarantee quality work. If you\'re not satisfied, we\'ll make it right!',
            'faq': 'Check out our comprehensive FAQ page for more answers!',
            'default': 'I\'m here to help! Could you please provide more details about what you\'re looking for?'
        };

        this.init();
    }

    init() {
        // Toggle chatbot window
        this.button.addEventListener('click', () => this.toggleWindow());
        this.closeButton.addEventListener('click', () => this.toggleWindow());

        // Send message
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Initial greeting
        this.addMessage('bot', 'Hello! 👋 Welcome to Home Services. How can I assist you today?');
    }

    toggleWindow() {
        this.window.classList.toggle('active');
        this.button.classList.toggle('active');
        
        if (this.window.classList.contains('active')) {
            this.input.focus();
        }
    }

    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage('user', message);
        this.input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Send message after a short delay
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.getResponse(message);
            this.addMessage('bot', response);
        }, 500);
    }

    addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;

        messageDiv.appendChild(contentDiv);
        this.messagesContainer.appendChild(messageDiv);

        // Auto scroll to bottom
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot typing-indicator';
        typingDiv.innerHTML = '<div class="message-content"><span></span><span></span><span></span></div>';
        typingDiv.id = 'typing-indicator';
        this.messagesContainer.appendChild(typingDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    getResponse(userMessage) {
        const message = userMessage.toLowerCase();

        // Check for exact matches
        if (this.responses[message]) {
            return this.responses[message];
        }

        // Check for keyword matches
        for (const [key, response] of Object.entries(this.responses)) {
            if (message.includes(key)) {
                return response;
            }
        }

        // Check for specific questions
        if (message.includes('price') || message.includes('cost')) {
            return this.responses['pricing'];
        }
        if (message.includes('book') || message.includes('appointment')) {
            return this.responses['booking'];
        }
        if (message.includes('provider') || message.includes('professional')) {
            return this.responses['providers'];
        }
        if (message.includes('call') || message.includes('phone') || message.includes('email')) {
            return this.responses['contact'];
        }
        if (message.includes('open') || message.includes('working hours')) {
            return this.responses['hours'];
        }
        if (message.includes('pay') || message.includes('payment')) {
            return this.responses['payment'];
        }
        if (message.includes('cancel')) {
            return this.responses['cancellation'];
        }
        if (message.includes('emergency')) {
            return this.responses['emergency'];
        }
        if (message.includes('thank')) {
            return 'You\'re welcome! Feel free to ask if you need anything else. 😊';
        }
        if (message.includes('bye') || message.includes('goodbye')) {
            return 'Thank you for visiting! Have a great day! 👋';
        }

        return this.responses['default'];
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Chatbot();
});
