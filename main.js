// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toLocaleString();
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    });
}

// Progress bars animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation classes
            if (entry.target.classList.contains('fade-in')) {
                entry.target.style.animationDelay = '0.2s';
            }
            
            // Trigger counter animation
            if (entry.target.querySelector('[data-target]')) {
                animateCounters();
            }
            
            // Trigger progress bar animation
            if (entry.target.classList.contains('campaigns')) {
                animateProgressBars();
            }
            
            // Add animate class for scroll animations
            if (entry.target.classList.contains('animate-on-scroll')) {
                entry.target.classList.add('animated');
            }
        }
    });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', () => {
    // Observe sections for animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Observe elements with animation classes
    document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right, .slide-in-left, .slide-in-right, .slide-in-up, .animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
    
    // Initialize animations for hero section immediately
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-in-up, .hero .fade-in-right').forEach(element => {
            element.style.animation = element.classList.contains('fade-in-up') ? 'fadeInUp 1s ease forwards' : 'fadeInRight 1s ease forwards';
        });
    }, 500);
});

// Contact form handling
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'var(--secondary-color)';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            e.target.reset();
        }, 2000);
    }, 2000);
});

// Add hover effects to cards
document.querySelectorAll('.feature-card, .campaign-card, .stat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Loading screen (optional)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Utility function for smooth animations
function animateElement(element, animation, duration = 1000) {
    element.style.animation = `${animation} ${duration}ms ease forwards`;
}

// Auto-hide mobile menu on resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

document.addEventListener('DOMContentLoaded', function () {
  const ctx = document.getElementById('donationTrendsChart').getContext('2d');

  // Fetch donation trend data from backend API (replace URL with actual endpoint)
  fetch('/api/donations/trends')
    .then(response => response.json())
    .then(data => {
      const labels = data.map(item => item.month);
      const donations = data.map(item => item.total);

      new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Donations (INR)',
            data: donations,
            fill: true,
            backgroundColor: 'rgba(102, 126, 234, 0.15)',
            borderColor: 'rgba(102, 126, 234, 1)',
            borderWidth: 2,
            tension: 0.3,
            pointBackgroundColor: 'rgba(102, 126, 234, 1)'
          }]
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
              title: { display: true, text: 'Amount (INR)' }
            },
            x: {
              title: { display: true, text: 'Month' }
            }
          },
          responsive: true
        }
      });
    })
    .catch(error => {
      console.error('Failed to load donation trends:', error);
    });
});

async function fetchImpactStory(userId) {
  // Mock API call - replace with actual endpoint later
  // You can integrate with AI text generation APIs like OpenAI GPT replacing this mock
  return new Promise(resolve => {
    setTimeout(() => {
      const stories = [
        "Your generous donation last month helped build clean water wells in 3 villages.",
        "Because of your support, 150 children received warm meals each day this winter.",
        "You helped fund educational scholarships for 12 underprivileged students this quarter."
      ];
      const story = stories[Math.floor(Math.random() * stories.length)];
      resolve(story);
    }, 1200);
  });
}

async function updateImpactStory() {
  const storyContainer = document.getElementById('impact-story');
  storyContainer.textContent = "Loading your personalized impact story...";
  // Fake user ID or fetch from session
  const userId = 'user123';

  try {
    const story = await fetchImpactStory(userId);
    storyContainer.textContent = story;
  } catch (err) {
    storyContainer.textContent = "Failed to load your impact story.";
    console.error(err);
  }
}

// Setup button refresh
document.getElementById('refresh-story-btn').addEventListener('click', updateImpactStory);

// Load story initially on page load
document.addEventListener('DOMContentLoaded', updateImpactStory);
