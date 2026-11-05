const navigation = [
  ["introduction", "Introduction", "⌂", "introduction.html"],
  ["page1", "Page 1", "▤", "page1.html"],
  ["page2", "Page 2", "▤", "page2.html"],
  ["page3", "Page 3", "▤", "page3.html"],
  ["page4", "Page 4", "▤", "page4.html"],
  ["ending", "Ending", "⌂", "ending.html"],
];

const currentPage = document.body.dataset.page;

const sidebar = `
    <aside class="sidebar" id="sidebar">

        <a href="introduction.html"
           target="_blank"
           rel="noopener"
           class="brand">

            <span class="brand-icon">K</span>

            <span class="brand-name">
                Konsensya
                <span class="brand-sub">PRESENTATION</span>
            </span>

        </a>

        <div class="nav-label">NAVIGATION</div>

        <nav class="nav">

            ${navigation
              .map(
                ([id, label, icon, href]) => `
                    <a
                        href="${href}"
                        target="_blank"
                        rel="noopener"
                        class="nav-link ${id === currentPage ? "active" : ""}"
                        ${id === currentPage ? 'aria-current="page"' : ""}
                    >
                        <span class="nav-icon">${icon}</span>
                        <span>${label}</span>
                    </a>
                `,
              )
              .join("")}

        </nav>

        <div class="sidebar-footer">
            HTML · CSS · JavaScript
        </div>

    </aside>
`;

document.querySelector("#sidebar-container").innerHTML = sidebar;

// MOBILE SIDEBAR

const menuButton = document.querySelector("#menuToggle");
const sidebarElement = document.querySelector("#sidebar");

menuButton.addEventListener("click", () => {
  const isOpen = sidebarElement.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
});

// CLOSE WHEN CLICKING OUTSIDE
menuButton.addEventListener("click", () => {
     new Audio("anime-ahh.mp3").play();
});

document.addEventListener("click", (event) => {
   
    if (window.matchMedia("(max-width: 640px)").matches &&
        sidebarElement.classList.contains("open") &&
        !sidebarElement.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {
        sidebarElement.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");
    }
});
