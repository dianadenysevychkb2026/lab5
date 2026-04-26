document.addEventListener("DOMContentLoaded", () => {
    const saveSysInfo = () => {
        const sysInfo = navigator.userAgent;
        localStorage.setItem("userSystemInfo", sysInfo);
    };
    const displaySysInfo = () => {
        const info = localStorage.getItem("userSystemInfo");
        const footerText = document.getElementById("storage-info");
        if (footerText) {
            if (info) {
                footerText.textContent = info;
            } else {
                footerText.textContent = "Data not found.";
            }
        }
    };
    saveSysInfo();
    displaySysInfo();
    const variantNumber = 12; 
    const url = `https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`;
    fetch(url)
        .then(response => response.json())
        .then(comments => {
            const commentsContainer = document.getElementById("comments-list");
            if (commentsContainer) {
                commentsContainer.innerHTML = ""; 
                comments.forEach(comment => {
                    const commentDiv = document.createElement("div");
                    commentDiv.classList.add("comment");
                    commentDiv.innerHTML = `
                        <strong>${comment.name}</strong> 
                        <span>(${comment.email})</span>
                        <p>${comment.body}</p>
                    `;
                    commentsContainer.appendChild(commentDiv);
                });
            }
        })
        .catch(error => {
            console.error("Error loading comments:", error);
            const commentsList = document.getElementById("comments-list");
            if (commentsList) {
                commentsList.innerText = "Failed to load comments.";
            }
        });
    const modal = document.getElementById("feedback-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const openFeedbackBtn = document.getElementById("open-feedback-btn");
    if (openFeedbackBtn && modal) {
        openFeedbackBtn.addEventListener("click", () => {
            modal.style.display = "block";
        });
    }
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }
    window.addEventListener("click", (event) => {
        if (modal && event.target === modal) {
            modal.style.display = "none";
        }
    });
    setTimeout(() => {
        if (modal) {
            modal.style.display = "block";
        }
    }, 60000); 
    const body = document.body;
    const themeBtn = document.getElementById("theme-toggle");
    const autoSetTheme = () => {
        const currentHour = new Date().getHours();
        if (currentHour >= 7 && currentHour < 21) {
            body.classList.remove("dark-theme");
        } else {
            body.classList.add("dark-theme");
        }
    };
    autoSetTheme();
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            body.classList.toggle("dark-theme");
        });
    }
});