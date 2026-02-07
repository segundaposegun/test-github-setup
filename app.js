// Ori & Paul - GitHub Test
// Simple counter to prove JS is working

let seconds = 0;

function updateCounter() {
    seconds++;
    document.getElementById('count').textContent = seconds;
}

// Start counting when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('💡 Ori says: GitHub connection verified!');
    console.log('🚀 Ready to build income-generating projects.');
    
    setInterval(updateCounter, 1000);
});

// Log some fun messages
console.log('%c Ori × Paul ', 'background: #e94560; color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold;');
console.log('Mission: $0 → $500 → $1K → $2K/month');
