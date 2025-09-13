// 🌟 Main Script
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // 🌟 Profile Page Elements
  const modal = document.getElementById("editModal");
  const editBtn = document.querySelector(".edit-btn");
  const closeBtns = document.querySelectorAll(".close");
  const logoutBtn = document.querySelector(".logout-btn");

  // Story Modal
  const storyModal = document.getElementById("storyModal");
  const storyForm = document.getElementById("addStoryForm");
  const storyText = document.getElementById("storyText");
  const storiesContainer = document.getElementById("storiesContainer");

  const profilePic = document.getElementById("profilePic");
  const heroSection = document.getElementById("heroSection");
  const profileAvatar = document.getElementById("profileAvatar");

  // Load profile from localStorage
  const profileNameEl = document.getElementById("profileName");
  const profileEmailEl = document.getElementById("profileEmail");
  const editName = document.getElementById("editName");
  const editEmail = document.getElementById("editEmail");

  function loadProfile() {
    const savedName = localStorage.getItem("profileName");
    const savedEmail = localStorage.getItem("profileEmail");

    if (savedName) {
      profileNameEl.textContent = savedName;
      editName.value = savedName;
    }
    if (savedEmail) {
      profileEmailEl.textContent = "Email: " + savedEmail;
      editEmail.value = savedEmail;
    }
  }

  // Load stories
  function loadStories() {
    storiesContainer.innerHTML = "";
    const stories = JSON.parse(localStorage.getItem("stories")) || [];
    stories.forEach((story) => {
      const div = document.createElement("div");
      div.classList.add("story");
      div.textContent = `📌 ${story}`;
      storiesContainer.appendChild(div);
    });
  }

  loadProfile();
  loadStories();

  // Open Edit Modal
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  }

  // Open Story Modal (when clicking profile or hero)
  [profilePic, heroSection, profileAvatar].forEach(el => {
    if (el) {
      el.addEventListener("click", () => {
        storyModal.style.display = "flex";
      });
    }
  });

  // Close Modals
  closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      modal.style.display = "none";
      storyModal.style.display = "none";
    });
  });

  // Save Profile Edits
  document.getElementById("editProfileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("profileName", editName.value);
    localStorage.setItem("profileEmail", editEmail.value);
    loadProfile();
    alert("✅ Profile updated successfully!");
    modal.style.display = "none";
  });

  // Add Story
  if (storyForm) {
    storyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const story = storyText.value.trim();
      if (story) {
        const stories = JSON.parse(localStorage.getItem("stories")) || [];
        stories.push(story);
        localStorage.setItem("stories", JSON.stringify(stories));
        loadStories();
        storyText.value = "";
        storyModal.style.display = "none";
        alert("✅ Story added!");
      }
    });
  }
  // Close modal if clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === modal || e.target === storyModal) {
      modal.style.display = "none";
      storyModal.style.display = "none";
    }
  });
});
