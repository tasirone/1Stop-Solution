const serviceGrid = document.getElementById("serviceGrid");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");
const backToTop = document.getElementById("backToTop");
const whatsappButton = document.getElementById("whatsappButton");
const callButton = document.getElementById("callButton");

const applyTheme = (mode) => {
	const isDark = mode === "dark";
	document.body.classList.toggle("theme-dark", isDark);
	themeToggle.setAttribute("aria-pressed", String(isDark));
	themeToggle.querySelector(".theme-toggle-icon").textContent = isDark ? "☀" : "☾";
	themeToggle.querySelector(".theme-toggle-label").textContent = isDark ? "Light mode" : "Dark mode";
	const label = `Switch to ${isDark ? "light" : "dark"} mode`;
	themeToggle.setAttribute("aria-label", label);
	themeToggle.title = label;
};

const readThemePreference = () => {
	try {
		return window.localStorage.getItem("theme");
	} catch (error) {
		console.warn("Unable to read the saved theme preference.", error);
		return null;
	}
};

const saveThemePreference = (mode) => {
	try {
		window.localStorage.setItem("theme", mode);
	} catch (error) {
		console.warn("Unable to save the theme preference.", error);
	}
};

const savedTheme = readThemePreference();
if (savedTheme) {
	applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
	applyTheme("dark");
}

themeToggle.addEventListener("click", () => {
	const menuWasOpen = navMenu.classList.contains("open");
	const nextTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
	saveThemePreference(nextTheme);
	applyTheme(nextTheme);
	if (menuWasOpen) {
		setMenuOpen(false);
		menuToggle.focus();
	}
});

const setMenuOpen = (isOpen) => {
	navMenu.classList.toggle("open", isOpen);
	menuToggle.setAttribute("aria-expanded", String(isOpen));
	menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
};

menuToggle.addEventListener("click", () => {
	setMenuOpen(!navMenu.classList.contains("open"));
});

navMenu.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		setMenuOpen(false);
	});
});

document.addEventListener('pointerdown', (e) => {
	if (!navMenu.classList.contains('open')) return;
	const target = e.target;
	if (navMenu.contains(target) || menuToggle.contains(target)) return;
	if (themeToggle.contains(target)) return;
	setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && navMenu.classList.contains("open")) {
		setMenuOpen(false);
		menuToggle.focus();
	}
});

if ("IntersectionObserver" in window) {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("visible");
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.15 });

	document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
	document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

const updateScrollState = () => {
	const docHeight = document.documentElement.scrollHeight - window.innerHeight;
	const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
	scrollProgress.style.width = `${scrolled}%`;
	siteHeader.classList.toggle("is-scrolled", window.scrollY > 20);
	if (backToTop) {
		backToTop.classList.toggle("show", window.scrollY > 500);
	}
};

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

if (backToTop) {
	backToTop.addEventListener("click", () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	});
}

if (whatsappButton) {
	whatsappButton.addEventListener("click", (event) => {
		event.preventDefault();
		window.open("https://wa.me/918100298083?text=Hello%20I%20need%20help%20with%20a%20service", "_blank", "noreferrer");
	});
}

if (callButton) {
	callButton.addEventListener("click", () => {
		window.location.href = "tel:+918100298083";
	});
}

document.querySelectorAll(".ripple").forEach((element) => {
	element.addEventListener("pointerdown", (event) => {
		const bounds = element.getBoundingClientRect();
		const ripple = document.createElement("span");
		ripple.className = "ripple-wave";
		const size = Math.max(bounds.width, bounds.height);
		ripple.style.width = ripple.style.height = `${size}px`;
		ripple.style.left = `${event.clientX - bounds.left - size / 2}px`;
		ripple.style.top = `${event.clientY - bounds.top - size / 2}px`;
		element.appendChild(ripple);
		ripple.addEventListener("animationend", () => ripple.remove());
	});
});

if (serviceGrid) {
	serviceGrid.addEventListener("click", (event) => {
		const btn = event.target.closest(".service-whatsapp");
		if (!btn) return;
		event.preventDefault();
		const service = btn.dataset.serviceTitle || "service";
		const message = `Hello, I need help with the "${service}" service. Please let me know the process and next steps.`;
		const url = `https://wa.me/918100298083?text=${encodeURIComponent(message)}`;
		window.open(url, "_blank", "noopener,noreferrer");
	});
}

document.documentElement.classList.replace("no-js", "js");
