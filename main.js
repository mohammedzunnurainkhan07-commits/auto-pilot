// AI Automation Hub - Main JavaScript File

// Initialize Vanta.js background
let vantaEffect;
document.addEventListener('DOMContentLoaded', function() {
    if (typeof VANTA !== 'undefined') {
        vantaEffect = VANTA.BIRDS({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            backgroundColor: 0x1a1a2e,
            color1: 0x667eea,
            color2: 0x764ba2,
            birdSize: 1.5,
            wingSpan: 25.00,
            speedLimit: 4.00,
            separation: 20.00,
            alignment: 20.00,
            cohesion: 20.00,
            quantity: 3.00
        });
    }
    
    // Initialize dashboard
    initializeDashboard();
    
    // Start real-time updates
    startRealTimeUpdates();
    
    // Initialize activity feed
    updateActivityFeed();
});

// Dashboard initialization
function initializeDashboard() {
    // Animate counters
    animateCounter('active-agents', 0, 12, 2000);
    animateCounter('automated-tasks', 0, 1247, 2500);
    
    // Simulate real-time data updates
    setInterval(updateMetrics, 5000);
}

// Animate counter function
function animateCounter(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Update metrics
function updateMetrics() {
    // Simulate metric changes
    const agents = document.getElementById('active-agents');
    const tasks = document.getElementById('automated-tasks');
    const efficiency = document.getElementById('efficiency');
    
    // Random fluctuations
    const currentAgents = parseInt(agents.textContent);
    const currentTasks = parseInt(tasks.textContent);
    const currentEfficiency = parseInt(efficiency.textContent);
    
    // Update with small random changes
    agents.textContent = currentAgents + Math.floor(Math.random() * 3) - 1;
    tasks.textContent = currentTasks + Math.floor(Math.random() * 10) + 1;
    
    const newEfficiency = currentEfficiency + Math.floor(Math.random() * 3) - 1;
    efficiency.textContent = Math.max(90, Math.min(99, newEfficiency)) + '%';
}

// Start real-time updates
function startRealTimeUpdates() {
    setInterval(() => {
        updateAgentStatus();
        updateActivityFeed();
    }, 10000);
}

// Update agent status
function updateAgentStatus() {
    const statusElements = document.querySelectorAll('#agent-status .text-green-300');
    statusElements.forEach(element => {
        const statuses = ['Running', 'Active', 'Processing', 'Idle', 'Optimizing'];
        element.textContent = statuses[Math.floor(Math.random() * statuses.length)];
    });
}

// Update activity feed
function updateActivityFeed() {
    const activities = [
        {
            icon: 'fas fa-robot',
            color: 'blue',
            title: 'Data Analysis Agent completed task',
            description: 'Processed 1,247 records in 2.3 seconds',
            time: '2 min ago'
        },
        {
            icon: 'fas fa-check',
            color: 'green',
            title: 'Security Monitor detected no threats',
            description: 'System scan completed successfully',
            time: '5 min ago'
        },
        {
            icon: 'fas fa-code',
            color: 'purple',
            title: 'Code Generator created new module',
            description: 'Generated 156 lines of optimized code',
            time: '8 min ago'
        },
        {
            icon: 'fas fa-bell',
            color: 'orange',
            title: 'Notification Agent sent alerts',
            description: 'Delivered 23 critical notifications',
            time: '12 min ago'
        },
        {
            icon: 'fas fa-cloud',
            color: 'indigo',
            title: 'Cloud Orchestrator optimized resources',
            description: 'Reduced infrastructure costs by 15%',
            time: '15 min ago'
        }
    ];
    
    const feed = document.getElementById('activity-feed');
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    
    // Create new activity element
    const activityElement = document.createElement('div');
    activityElement.className = 'bg-white p-4 rounded-lg flex items-center justify-between';
    activityElement.innerHTML = `
        <div class="flex items-center space-x-4">
            <div class="w-10 h-10 bg-${randomActivity.color}-100 rounded-full flex items-center justify-center">
                <i class="${randomActivity.icon} text-${randomActivity.color}-600"></i>
            </div>
            <div>
                <p class="font-medium text-gray-800">${randomActivity.title}</p>
                <p class="text-sm text-gray-600">${randomActivity.description}</p>
            </div>
        </div>
        <span class="text-sm text-gray-500">${randomActivity.time}</span>
    `;
    
    // Add to top of feed
    feed.insertBefore(activityElement, feed.firstChild);
    
    // Remove old items if too many
    if (feed.children.length > 6) {
        feed.removeChild(feed.lastChild);
    }
}

// Demo functions
function startDemo() {
    // Show demo modal or start interactive demo
    showNotification('AI Demo Started', 'The intelligent automation demo is now running. Watch the dashboard for real-time updates!', 'success');
    
    // Simulate demo activities
    setTimeout(() => {
        showNotification('Agent Deployed', 'Conversational AI agent has been successfully deployed and is ready for interactions.', 'info');
    }, 2000);
    
    setTimeout(() => {
        showNotification('Workflow Executed', 'Automated workflow completed with 99% efficiency. All tasks processed successfully.', 'success');
    }, 5000);
}

function showAgentBuilder() {
    showNotification('Agent Builder', 'Custom AI Agent Builder coming soon! For now, explore our pre-built agent templates.', 'info');
}

// Workflow functions
function addWorkflowStep() {
    const steps = [
        { name: 'Data Processing', icon: 'fas fa-database', color: 'blue' },
        { name: 'Notification', icon: 'fas fa-bell', color: 'green' },
        { name: 'API Integration', icon: 'fas fa-plug', color: 'purple' },
        { name: 'ML Model', icon: 'fas fa-network-wired', color: 'orange' }
    ];
    
    const randomStep = steps[Math.floor(Math.random() * steps.length)];
    const workflowSteps = document.getElementById('workflow-steps');
    
    const stepElement = document.createElement('div');
    stepElement.className = `bg-white p-4 rounded-lg border-l-4 border-${randomStep.color}-500 flex items-center justify-between`;
    stepElement.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="${randomStep.icon} text-${randomStep.color}-500"></i>
            <span>${randomStep.name}</span>
        </div>
        <button onclick="removeStep(this)" class="text-red-500 hover:text-red-700">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    workflowSteps.appendChild(stepElement);
    updateWorkflowStatus('Updated');
}

function addStep(type) {
    const stepTypes = {
        'data-processing': { name: 'Data Processing', icon: 'fas fa-database', color: 'blue' },
        'notification': { name: 'Notification', icon: 'fas fa-bell', color: 'green' },
        'api-call': { name: 'API Integration', icon: 'fas fa-plug', color: 'purple' },
        'ml-model': { name: 'ML Model', icon: 'fas fa-network-wired', color: 'orange' }
    };
    
    const step = stepTypes[type];
    const workflowSteps = document.getElementById('workflow-steps');
    
    const stepElement = document.createElement('div');
    stepElement.className = `bg-white p-4 rounded-lg border-l-4 border-${step.color}-500 flex items-center justify-between`;
    stepElement.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="${step.icon} text-${step.color}-500"></i>
            <span>${step.name}</span>
        </div>
        <button onclick="removeStep(this)" class="text-red-500 hover:text-red-700">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    workflowSteps.appendChild(stepElement);
    updateWorkflowStatus('Modified');
}

function removeStep(button) {
    button.parentElement.remove();
    updateWorkflowStatus('Modified');
}

function saveWorkflow() {
    updateWorkflowStatus('Saved');
    showNotification('Workflow Saved', 'Your automation workflow has been saved successfully.', 'success');
}

function testWorkflow() {
    updateWorkflowStatus('Testing');
    showNotification('Workflow Test', 'Testing your automation workflow...', 'info');
    
    setTimeout(() => {
        updateWorkflowStatus('Completed');
        showNotification('Test Complete', 'Workflow test completed successfully. All steps executed correctly.', 'success');
    }, 3000);
}

function updateWorkflowStatus(status) {
    const statusElement = document.getElementById('workflow-status');
    statusElement.textContent = status;
    
    // Update color based on status
    statusElement.className = 'font-medium ';
    switch(status.toLowerCase()) {
        case 'ready':
            statusElement.className += 'text-green-600';
            break;
        case 'testing':
            statusElement.className += 'text-yellow-600';
            break;
        case 'completed':
            statusElement.className += 'text-green-600';
            break;
        case 'saved':
            statusElement.className += 'text-blue-600';
            break;
        default:
            statusElement.className += 'text-gray-600';
    }
}

// Agent deployment functions
function deployAgent(type) {
    const agentTypes = {
        'conversational': 'Conversational AI Agent',
        'analytics': 'Data Analysis Agent',
        'security': 'Security Monitor Agent',
        'codegen': 'Code Generator Agent',
        'qa': 'Quality Assurance Agent',
        'cloud': 'Cloud Orchestrator Agent'
    };
    
    const agentName = agentTypes[type];
    showNotification('Agent Deployment', `Deploying ${agentName}...`, 'info');
    
    setTimeout(() => {
        showNotification('Agent Deployed', `${agentName} has been successfully deployed and is now active.`, 'success');
        
        // Update agent count
        const agentCount = document.getElementById('active-agents');
        agentCount.textContent = parseInt(agentCount.textContent) + 1;
    }, 2000);
}

// Notification system
function showNotification(title, message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 z-50 max-w-sm bg-white rounded-lg shadow-lg border-l-4 p-4 transform translate-x-full transition-transform duration-300`;
    
    // Set border color based on type
    const colors = {
        'success': 'border-green-500',
        'error': 'border-red-500',
        'warning': 'border-yellow-500',
        'info': 'border-blue-500'
    };
    
    const icons = {
        'success': 'fas fa-check-circle text-green-500',
        'error': 'fas fa-exclamation-circle text-red-500',
        'warning': 'fas fa-exclamation-triangle text-yellow-500',
        'info': 'fas fa-info-circle text-blue-500'
    };
    
    notification.className += ` ${colors[type]}`;
    
    notification.innerHTML = `
        <div class="flex items-start">
            <div class="flex-shrink-0">
                <i class="${icons[type]} text-xl"></i>
            </div>
            <div class="ml-3 flex-1">
                <h4 class="text-sm font-medium text-gray-900">${title}</h4>
                <p class="text-sm text-gray-600 mt-1">${message}</p>
            </div>
            <div class="ml-4 flex-shrink-0 flex">
                <button onclick="this.parentElement.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Smooth scrolling for navigation links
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

// Cleanup Vanta.js on page unload
window.addEventListener('beforeunload', () => {
    if (vantaEffect) {
        vantaEffect.destroy();
    }
});

// Add scroll-based animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.card-hover, .bg-white');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Export functions for global access
window.startDemo = startDemo;
window.showAgentBuilder = showAgentBuilder;
window.addWorkflowStep = addWorkflowStep;
window.addStep = addStep;
window.removeStep = removeStep;
window.saveWorkflow = saveWorkflow;
window.testWorkflow = testWorkflow;
window.deployAgent = deployAgent;