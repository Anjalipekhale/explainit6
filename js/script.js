// DOM elements
const conceptTitle = document.getElementById('concept-title');
const conceptExplanation = document.getElementById('concept-explanation');
const loadingExplanation = document.getElementById('loading-explanation');
const errorMessage = document.getElementById('error-message');
const retryButton = document.getElementById('retry-button');
const backButton = document.getElementById('back-button');
const speakButton = document.getElementById('speak-button');
const simplifyButton = document.getElementById('simplify-button');
const exampleButton = document.getElementById('example-button');
const conceptIcon = document.getElementById('concept-icon');
const funFactsSection = document.getElementById('fun-facts');
const factsContent = document.getElementById('facts-content');

// Get topic from URL parameters
const params = new URLSearchParams(window.location.search);
const topic = params.get('topic');

// Set concept title
if (topic) {
  conceptTitle.innerText = `What is ${topic}?`;
  setConceptIcon(topic);
} else {
  conceptTitle.innerText = "What is this?";
  window.location.href = 'index.html'; // Redirect if no topic
}

// Set appropriate icon based on topic
function setConceptIcon(topic) {
  const iconMap = {
    'credit card': '💳',
    'wifi': '📶',
    'large language model': '🤖',
    'llm': '🤖',
    'sleep': '😴',
    'rainbow': '🌈',
    'computer': '💻',
    'default': '❓'
  };
  
  const lowerTopic = topic.toLowerCase();
  conceptIcon.textContent = iconMap[lowerTopic] || iconMap['default'];
}

// Fetch explanation from AI
function fetchExplanation() {
  // Show loading, hide explanation and error
  loadingExplanation.classList.remove('hidden');
  conceptExplanation.classList.add('hidden');
  errorMessage.classList.add('hidden');
  funFactsSection.classList.add('hidden');
  
  // In a real implementation, you would call your backend API here
  // For demonstration, we'll simulate an API call with a timeout
  simulateAIExplanation(topic)
    .then(data => {
      // Success - display explanation and facts
      conceptExplanation.innerHTML = formatExplanation(data.explanation);
      factsContent.innerHTML = formatExplanation(data.funFacts);
      
      loadingExplanation.classList.add('hidden');
      conceptExplanation.classList.remove('hidden');
      conceptExplanation.classList.add('fade-in');
      
      // Show fun facts after a short delay
      setTimeout(() => {
        funFactsSection.classList.remove('hidden');
        funFactsSection.classList.add('fade-in');
      }, 500);
    })
    .catch(error => {
      // Error - show error message
      console.error('Error fetching explanation:', error);
      loadingExplanation.classList.add('hidden');
      errorMessage.classList.remove('hidden');
    });
}

// Simulate AI explanation (replace with actual API call)
function simulateAIExplanation(topic) {
  return new Promise((resolve, reject) => {
    // Simulate API delay
    setTimeout(() => {
      // Simulate occasional failure (10% chance)
      if (Math.random() < 0.1) {
        reject(new Error("API service temporarily unavailable"));
        return;
      }
      
      // Simple simulated responses for demonstration
      const explanations = {
        'credit card': {
          explanation: `A credit card is like a special card that lets you buy things now and pay for them later. It's like when you borrow a toy from a friend and promise to give it back tomorrow. But with a credit card, you're borrowing money from the bank to buy things, and you have to pay the bank back. If you don't pay back on time, the bank might charge you extra money, just like if you kept your friend's toy for too long, they might be a little upset!`,
          funFacts: `The first credit card was made of cardboard! Today, most credit cards are made of plastic. Some credit cards have pictures of superheroes or cartoon characters on them. Grown-ups have to be very careful with credit cards, just like you're careful with your favorite toys.`
        },
        
        'wifi': {
          explanation: `WiFi is like magic invisible strings that connect your tablet or computer to the internet without any wires! It's like when you talk to your friend across the playground - your words travel through the air to reach them. WiFi sends information through the air so you can watch videos, play games, and learn new things online. The WiFi router is like a special speaker that sends these invisible messages to your devices.`,
          funFacts: `WiFi signals can travel through walls! The name "WiFi" doesn't actually mean anything special - it was just a catchy name. Some people call it "wireless fidelity." The first WiFi was created in 1991. Your WiFi at home has a special name called an SSID.`
        },
        
        'large language model': {
          explanation: `A large language model is like a super smart robot friend that has read lots and lots of books, stories, and websites. It's really good at understanding what you're asking and giving you answers in a way that makes sense. It's like having a friend who knows almost everything and can help explain things to you! This robot friend doesn't have feelings or thoughts like people do - it just uses all the things it has read to help answer your questions.`,
          funFacts: `Some language models have read millions of books! They can write stories, poems, and even help with homework. The "large" in large language model means it has learned from a huge amount of information. They're like very fast readers who never get tired!`
        },
        
        'sleep': {
          explanation: `Sleep is like recharging your body's batteries! When you sleep, your body gets busy fixing things, growing, and storing all the new things you learned during the day. It's like when you put your tablet on charge at night so it has enough power for the next day. Your brain also cleans itself while you sleep, getting rid of things you don't need anymore. That's why after a good night's sleep, you wake up feeling fresh and ready for new adventures!`,
          funFacts: `Dolphins sleep with one eye open! Giraffes only need about 2 hours of sleep each day. When you dream, your brain is very active. Some people dream in color, and some dream in black and white. Kids need more sleep than grown-ups because they're growing so fast!`
        },
        
        'rainbow': {
          explanation: `A rainbow is like nature's beautiful painting in the sky! It happens when sunlight passes through tiny raindrops in the air. The sunlight is actually made of all the colors mixed together, but when it goes through the raindrops, it separates into all the beautiful colors we see - red, orange, yellow, green, blue, indigo, and violet. It's like when you shine light through a prism and see all the colors appear. Rainbows are special treats from nature after it rains!`,
          funFacts: `You can never actually reach the end of a rainbow! Every person sees their own special rainbow - no two people see exactly the same one. Sometimes there can be double rainbows. The colors of the rainbow always appear in the same order. Moonlight can also make rainbows, but they're very rare and hard to see.`
        },
        
        'computer': {
          explanation: `A computer is like a super smart electronic brain that can follow instructions very quickly. It's made of different parts that work together - there's a part that thinks (like your brain), a part that remembers things (like your memory), and a part that shows you pictures and words (like a TV screen). You can tell the computer what to do by typing on the keyboard or touching the screen, and it will help you draw pictures, play games, watch videos, and learn new things!`,
          funFacts: `The first computers were as big as a room! Today, computers can fit in your pocket. Some computers help rockets fly to space. The mouse got its name because it looked like a real mouse with a tail (the cord). There are more computers in the world than there are people!`
        }
      };
      
      // Return explanation for the topic or a default one
      const lowerTopic = topic.toLowerCase();
      if (explanations[lowerTopic]) {
        resolve(explanations[lowerTopic]);
      } else {
        resolve({
          explanation: `Imagine that ${topic} is like a special toy or game. It's something that helps people in a certain way or makes life more fun or interesting. Just like how your favorite toy has a special job to make you happy, ${topic} has its own special job too!`,
          funFacts: `Learning about ${topic} can be really fun! Many things in our world work together like puzzle pieces, and ${topic} is one of those pieces. The more we learn about different things, the more we understand how amazing our world is!`
        });
      }
    }, 2000); // Simulate 2-second API delay
  });
}

// Format the explanation text with paragraphs
function formatExplanation(text) {
  // Split into sentences and create paragraphs
  const sentences = text.split('. ');
  let formattedText = '';
  
  for (let i = 0; i < sentences.length; i++) {
    if (sentences[i].trim()) {
      formattedText += `<p>${sentences[i].trim()}.</p>`;
    }
  }
  
  return formattedText;
}

// Text-to-speech functionality
speakButton.addEventListener('click', () => {
  const explanationText = conceptExplanation.innerText;
  
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(explanationText);
    utterance.rate = 0.9; // Slightly slower for child-like explanation
    utterance.pitch = 1.2; // Slightly higher pitch
    speechSynthesis.speak(utterance);
  } else {
    alert("Sorry, your browser doesn't support text-to-speech.");
  }
});

// Simplify explanation further
simplifyButton.addEventListener('click', () => {
  // In a real implementation, this would call the AI API again
  alert(`Making ${topic} even simpler! (This would call the AI API with a 'simplify' request)`);
});

// Show example
exampleButton.addEventListener('click', () => {
  // In a real implementation, this would call the AI API for an example
  alert(`Showing a fun example about ${topic}! (This would call the AI API for an example)`);
});

// Retry fetching explanation
retryButton.addEventListener('click', fetchExplanation);

// Go back to main page
backButton.addEventListener('click', () => {
  window.location.href = 'index.html';
});

// Initialize - fetch explanation when page loads
document.addEventListener('DOMContentLoaded', fetchExplanation);