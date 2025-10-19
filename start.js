// Main action buttons
document.querySelector('.start-btn').onclick = function () {
  alert('Starting the learning adventure!');
};

document.querySelector('.view-btn').onclick = function () {
  alert('Here you can see all materials.');
};

// Progress bar (put logic here for real tracking)
const progress = 0;
document.querySelector('.progress-bar').style.width = progress + '%';
document.querySelector('.progress-percent').textContent = progress + '%';

// Course Content button
document.querySelector('.cc-btn').onclick = function () {
  alert('Welcome to Math Adventures!');
};
