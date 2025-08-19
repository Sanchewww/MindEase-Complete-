document.addEventListener("DOMContentLoaded", () => {
  console.log("Script loaded!");

  // 🔹 Sign-In Modal Logic
  const signinModal = document.getElementById("signin-modal");
  const signinOpenBtn = document.querySelector(".signin-btn");
  const signinCloseBtn = document.getElementById("close-modal");

  if (signinModal && signinOpenBtn && signinCloseBtn) {
    signinOpenBtn.addEventListener("click", () => {
      signinModal.style.display = "flex";
    });

    signinCloseBtn.addEventListener("click", () => {
      signinModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === signinModal) {
        signinModal.style.display = "none";
      }
    });
  }

  // 🔹 Sign-In / Sign-Up Tab Switcher Logic
  const showSignin = document.getElementById("show-signin");
  const showSignup = document.getElementById("show-signup");
  const signinForm = document.getElementById("signin-form");
  const signupForm = document.getElementById("signup-form");

  if (showSignin && showSignup && signinForm && signupForm) {
    showSignin.addEventListener("click", () => {
      signinForm.style.display = "block";
      signupForm.style.display = "none";
      showSignin.classList.add("active");
      showSignup.classList.remove("active");
    });

    showSignup.addEventListener("click", () => {
      signinForm.style.display = "none";
      signupForm.style.display = "block";
      showSignup.classList.add("active");
      showSignin.classList.remove("active");
    });
  }

  // 🔹 Mood Selection Logic + Backend Save
  const moods = document.querySelectorAll(".mood");
  if (moods.length > 0) {
    moods.forEach(mood => {
      mood.addEventListener("click", async () => {
        // UI highlight logic
        moods.forEach(m => m.classList.remove("selected"));
        mood.classList.add("selected");

        // Get mood and email
        const selectedMood = mood.dataset.mood;
        const email = localStorage.getItem("email");

        if (!email) {
          alert("Please log in to save your mood.");
          return;
        }

        // Save mood to backend
        try {
          const res = await fetch("http://127.0.0.1:8000/mood/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, mood: selectedMood }),
          });

          const data = await res.json();

          if (res.ok) {
            alert("✅ Mood saved!");
          } else {
            alert(`❌ Error: ${data.detail}`);
          }
        } catch (err) {
          console.error("Error saving mood:", err);
          alert("Something went wrong while saving mood.");
        }
      });
    });
  }

  // 🔹 Mood History Modal & Calendar Logic
  const historyBtn = document.getElementById("view-history-btn");
  const historyModal = document.getElementById("history-modal");
  const closeHistoryBtn = document.getElementById("close-history");
  const calendarDiv = document.getElementById("calendar");

  if (historyBtn && historyModal && closeHistoryBtn && calendarDiv) {
    historyBtn.addEventListener("click", async () => {
      historyModal.style.display = "flex";

      const email = localStorage.getItem("email");
      if (!email) {
        alert("Please log in to view mood history.");
        return;
      }

      try {
        const res = await fetch(`http://127.0.0.1:8000/mood/history?email=${email}`);
        const moodHistory = await res.json();

        if (res.ok) {
          renderCalendar(moodHistory);
        } else {
          alert(`⚠️ Couldn't fetch history: ${moodHistory.detail}`);
        }
      } catch (err) {
        console.error("Error loading mood history:", err);
        alert("Something went wrong.");
      }
    });

    closeHistoryBtn.addEventListener("click", () => {
      historyModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === historyModal) {
        historyModal.style.display = "none";
      }
    });

    function renderCalendar(data) {
      calendarDiv.innerHTML = "";

      const today = new Date();
      const year = today.getFullYear();
      const month = today.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const firstDay = new Date(year, month, 1).getDay();

      for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement("div");
        emptyCell.className = "calendar-day";
        calendarDiv.appendChild(emptyCell);
      }

      for (let i = 1; i <= daysInMonth; i++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
        const emoji = data[dateStr] || "⬜";
        const dayBox = document.createElement("div");
        dayBox.className = "calendar-day";
        dayBox.innerText = `${i}\n${emoji}`;
        calendarDiv.appendChild(dayBox);
      }
    }
  }


  // 🔹 Feature Cards Scroll Animation (optional section)
  const cards = document.querySelectorAll(".feature-card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.setProperty('--delay', `${i * 0.2}s`);
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.3
  });

  cards.forEach(card => observer.observe(card));
});


// --- Private Journal Modal Logic ---
const journalModal = document.getElementById("journal-modal");
const closeJournalBtn = document.getElementById("close-journal");
const journalCard = document.querySelector(".journal-card");

if (journalModal && closeJournalBtn && journalCard) {
  journalCard.addEventListener("click", () => {
    journalModal.style.display = "flex";
  });

  closeJournalBtn.addEventListener("click", () => {
    journalModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === journalModal) {
      journalModal.style.display = "none";
    }
  });
}

// Open AI Music Therapy Modal
const aiMusicBtn = document.getElementById("ai-music-btn");
const musicModal = document.getElementById("music-modal");
const closeMusic = document.getElementById("close-music");

if (aiMusicBtn && musicModal && closeMusic) {
  aiMusicBtn.addEventListener("click", () => {
    musicModal.style.display = "flex";
  });

  closeMusic.addEventListener("click", () => {
    musicModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === musicModal) {
      musicModal.style.display = "none";
    }
  });
}

let selectedMood = null;

document.querySelectorAll(".mood-option").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mood-option").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedMood = btn.dataset.mood;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // Music Modal Logic
  const musicBtn = document.querySelector(".feature-card:nth-child(3)");
  const musicModal = document.getElementById("music-modal");
  const closeMusicBtn = document.getElementById("close-music");
  const moodButtons = document.querySelectorAll(".mood-option");
  const generateBtn = document.getElementById("generate-playlist");
  const playlistOutput = document.getElementById("playlist-output");

  const playlistMap = {
    happy: "37i9dQZF1DXdPec7aLTmlC",
    sad: "37i9dQZF1DX3YSRoSdA634",
    anxious: "37i9dQZF1DX3PIPIT6lEg5",
    calm: "37i9dQZF1DX4sWSpwq3LiO",
    confused: "37i9dQZF1DWT6SJaitNDax",
    lazy: "37i9dQZF1DX2sUQwD7tbmL"
  };

  musicBtn.addEventListener("click", () => {
    musicModal.style.display = "flex";
    resetMusicModal();
  });

  closeMusicBtn.addEventListener("click", () => {
    musicModal.style.display = "none";
    resetMusicModal();
  });

  window.addEventListener("click", (e) => {
    if (e.target === musicModal) {
      musicModal.style.display = "none";
      resetMusicModal();
    }
  });

  let selectedMood = null;

  moodButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      moodButtons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedMood = btn.dataset.mood;
    });
  });

  generateBtn.addEventListener("click", () => {
    if (!selectedMood) {
      playlistOutput.innerHTML = "<p>Please select a mood first.</p>";
      return;
    }

    const playlistId = playlistMap[selectedMood];
    playlistOutput.innerHTML = `
      <h4>🎧 Playlist for feeling <strong>${selectedMood}</strong>:</h4>
      <iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/${playlistId}" width="100%" height="380" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
    `;
  });

  function resetMusicModal() {
    selectedMood = null;
    moodButtons.forEach(btn => btn.classList.remove("selected"));
    playlistOutput.innerHTML = "";
  }
});

// Wellness Blog Modal Logic
const blogBtn = document.querySelector(".feature-card.blog-btn");
const blogModal = document.getElementById("blog-modal");
const closeBlogBtn = document.getElementById("close-blog");

if (blogBtn && blogModal && closeBlogBtn) {
  blogBtn.addEventListener("click", () => {
    blogModal.style.display = "flex";
  });

  closeBlogBtn.addEventListener("click", () => {
    blogModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === blogModal) {
      blogModal.style.display = "none";
    }
  });
}

// Crisis Support Modal Logic
const crisisBtn = document.querySelector(".feature-card.crisis-btn");
const crisisModal = document.getElementById("crisis-modal");
const closeCrisisBtn = document.getElementById("close-crisis");

if (crisisBtn && crisisModal && closeCrisisBtn) {
  crisisBtn.addEventListener("click", () => {
    crisisModal.style.display = "flex";
  });

  closeCrisisBtn.addEventListener("click", () => {
    crisisModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === crisisModal) {
      crisisModal.style.display = "none";
    }
  });
}

// AI Playlist Generator
document.querySelectorAll(".mood-option").forEach((button) => {
  button.addEventListener("click", async () => {
    const mood = button.dataset.mood;
    const outputDiv = document.getElementById("playlist-output");

    outputDiv.innerHTML = "Generating your playlist... 🎶";

    try {
      const response = await fetch(`http://127.0.0.1:8000/music/${mood}`);
      const data = await response.json();

      if (!response.ok || !data || data.error) {
        outputDiv.innerHTML = `<p>😕 ${data?.error || "Failed to fetch playlist."}</p>`;
        return;
      }

      if (!Array.isArray(data) || data.length === 0) {
        outputDiv.innerHTML = "<p>No songs found for this mood. 🎧</p>";
        return;
      }

      const playlistHTML = data
        .map(
          (song) =>
            `<div class="song"><a href="${song.link}" target="_blank">🎵 ${song.name}</a></div>`
        )
        .join("");

      outputDiv.innerHTML = `
        <div class="playlist-box">
          <h4>Feeling <em>${mood}</em>? Here's your AI-curated playlist:</h4>
          ${playlistHTML}
        </div>
      `;
    } catch (error) {
      console.error("Error fetching playlist:", error);
      outputDiv.innerHTML = `<p>Oops! Something went wrong 😢</p>`;
    }
  });
});


// 🔐 SIGN UP BUTTON HANDLER - UPDATED
document.querySelector("#signup-form .signin-submit").addEventListener("click", async () => {
  const name = document.querySelector("#signup-form input[placeholder='Name']").value.trim();
  const email = document.querySelector("#signup-form input[placeholder='Email']").value.trim();
  const password = document.querySelector("#signup-form input[placeholder='Password']").value;

  if (!name || !email || !password) {
    alert("Please fill all fields to sign up.");
    return;
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: name,
        email,
        password
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Signup successful! You can now sign in.");
      document.getElementById("show-signin").click();
      // Clear form
      document.querySelector("#signup-form input[placeholder='Name']").value = "";
      document.querySelector("#signup-form input[placeholder='Email']").value = "";
      document.querySelector("#signup-form input[placeholder='Password']").value = "";
    } else {
      throw new Error(data.detail || "Signup failed");
    }
  } catch (err) {
    alert(`Signup error: ${err.message}`);
    console.error(err);
  }
});

// 🔐 SIGN IN BUTTON HANDLER - UPDATED
document.querySelector("#signin-form .signin-submit").addEventListener("click", async () => {
  const email = document.querySelector("#signin-form input[placeholder='Email']").value.trim();
  const password = document.querySelector("#signin-form input[placeholder='Password']").value;

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  try {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const res = await fetch("http://127.0.0.1:8000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Login failed");
    }

    const data = await res.json();

    // Save user info
    localStorage.setItem("email", email);
    localStorage.setItem("username", data.username);
    localStorage.setItem("user_id", data.user_id);

    // Update UI
    alert("Login successful!");
    document.getElementById("signin-modal").style.display = "none";
    updateLoginUI();

    // Clear form
    document.querySelector("#signin-form input[placeholder='Email']").value = "";
    document.querySelector("#signin-form input[placeholder='Password']").value = "";
  } catch (err) {
    alert(`Login error: ${err.message}`);
    console.error(err);
  }
});

// 🎭 MOOD SUBMISSION HANDLER - UPDATED
document.querySelectorAll(".mood-option").forEach((moodBtn) => {
  moodBtn.addEventListener("click", async () => {
    const selectedMood = moodBtn.dataset.mood;
    const userEmail = localStorage.getItem("email");

    if (!userEmail) {
      alert("You must be logged in to save mood.");
      return;
    }

    try {
      // Get user ID
      const userRes = await fetch(`http://127.0.0.1:8000/auth/get-user-id/${userEmail}`);
      if (!userRes.ok) {
        throw new Error("Failed to fetch user ID");
      }
      const userData = await userRes.json();
      const userId = userData.user_id;

      // Get today's date
      const today = new Date().toISOString().split('T')[0];

      // Submit mood
      const moodRes = await fetch("http://127.0.0.1:8000/mood/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          date: today,
          mood_emoji: selectedMood
        }),
      });

      if (!moodRes.ok) {
        const errorData = await moodRes.json();
        throw new Error(errorData.detail || "Failed to save mood");
      }

      alert("✅ Mood saved successfully!");
    } catch (err) {
      alert(`❌ Error: ${err.message}`);
      console.error("Mood save error:", err);
    }
  });
});

// 📅 MOOD HISTORY FETCH - UPDATED
async function fetchMoodHistory() {
  const userId = localStorage.getItem("user_id");
  if (!userId) {
    alert("Please log in to view mood history");
    return;
  }

  try {
    const res = await fetch(`http://127.0.0.1:8000/mood/history/${userId}`);
    if (!res.ok) {
      throw new Error("Failed to fetch mood history");
    }
    return await res.json();
  } catch (err) {
    console.error("Mood history error:", err);
    return [];
  }
}

// 🔁 Update UI after login - UPDATED
function updateLoginUI() {
  const username = localStorage.getItem("username");
  const signinBtn = document.querySelector(".signin-btn");

  if (username && signinBtn) {
    signinBtn.textContent = `Logout (${username})`;
    
    // Update click handler for logout
    signinBtn.onclick = () => {
      localStorage.removeItem("email");
      localStorage.removeItem("username");
      localStorage.removeItem("user_id");
      signinBtn.textContent = "Sign In";
      signinBtn.onclick = () => {
        document.getElementById("signin-modal").style.display = "flex";
      };
      alert("You have been logged out.");
    };
  }
}

// ✅ Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  updateLoginUI();
  
  // Restore original signin button behavior if not logged in
  if (!localStorage.getItem("username")) {
    document.querySelector(".signin-btn").onclick = () => {
      document.getElementById("signin-modal").style.display = "flex";
    };
  }
});