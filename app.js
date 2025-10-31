// Register service worker, show splash, then redirect to Google Site
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js').catch(()=>{/*sw failed*/});
}

function goToSite() {
  // Use a short delay to show the splash
  window.location.href = "https://sites.google.com/view/changetheworld2026/home";
}

// Hide the splash and then redirect after a short delay (1.6s)
window.addEventListener('load', function() {
  setTimeout(goToSite, 1600);
});
