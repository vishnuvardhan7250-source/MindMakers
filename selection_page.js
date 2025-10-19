
document.querySelector('.profile-btn').addEventListener('click', function() {
    alert('Profile section coming soon!');
});

// "Start Learning" button interactions for all cards
const buttons = document.querySelectorAll('.start-btn');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert("Redirecting to course details (demo)!");
    });
});
