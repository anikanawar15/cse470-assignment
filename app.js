// Load Navbar HTML
fetch('navbar.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('navbar').innerHTML = data;
    updateNavbarForUser();
  });

function updateNavbarForUser() {
  const userRole = localStorage.getItem("userRole");
  const nav = document.getElementById("nav-links");

  if (userRole === "worker" || userRole === "client") {
    nav.innerHTML = `
      <button onclick="goTo('profile')">Profile</button>
      <button onclick="goTo('booking')">Booking & Chat</button>
      <button onclick="goTo('payment')">Payment</button>
      <button onclick="goTo('review')">Review</button>
      <button onclick="goTo('job-posting')">Job Posting</button>
      <button onclick="goTo('achievements')">Achievements</button>
      <button onclick="goTo('reports')">Reports</button>
      <button onclick="goTo('skills')">Skill Listing</button>
      <button onclick="logout()">Logout</button>
    `;
  }
}

function goTo(page) {
  location.href = `${page}.html`;
}

// Move logout() here
function logout() {
  firebase.auth().signOut().then(() => {
    localStorage.removeItem("userRole");
    alert("Logged out successfully!");
    window.location.href = "index.html";
  }).catch((error) => {
    alert("Error logging out: " + error.message);
  });
}
