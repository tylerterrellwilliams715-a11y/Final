// Experience filter on resume.html
const filterButtons = document.querySelectorAll(".filter-btn");
const roleItems = document.querySelectorAll(".role-item[data-category]");

if (filterButtons.length > 0 && roleItems.length > 0) {
	filterButtons.forEach(function (button) {
		button.addEventListener("click", function () {
			const selected = button.getAttribute("data-filter");

			filterButtons.forEach(function (btn) {
				btn.classList.remove("active");
			});
			button.classList.add("active");

			roleItems.forEach(function (item) {
				const category = item.getAttribute("data-category");
				if (selected === "all" || category === selected) {
					item.classList.remove("hidden");
				} else {
					item.classList.add("hidden");
				}
			});
		});
	});
}

// Contact form validation + mailto draft on contact.html
const contactForm = document.getElementById("contact-form");

if (contactForm) {
	contactForm.addEventListener("submit", function (event) {
		event.preventDefault();

		const nameVal = document.getElementById("full-name").value.trim();
		const emailVal = document.getElementById("email").value.trim();
		const messageVal = document.getElementById("message").value.trim();

		const errorBox = document.getElementById("form-errors");
		const successBox = document.getElementById("form-success");
		const errors = [];

		if (nameVal === "") {
			errors.push("Name cannot be blank.");
		} else if (!nameVal.includes(" ")) {
			errors.push("Please include both a first and last name.");
		}

		if (emailVal === "") {
			errors.push("Email cannot be blank.");
		} else if (!emailVal.includes("@") || !emailVal.includes(".")) {
			errors.push("Please enter a valid email address.");
		}

		if (messageVal === "") {
			errors.push("Message cannot be blank.");
		} else if (messageVal.length > 300) {
			errors.push("Message must be 300 characters or fewer.");
		}

		if (errors.length > 0) {
			errorBox.innerHTML = errors.join("<br>");
			errorBox.classList.remove("hidden");
			successBox.classList.add("hidden");
			successBox.textContent = "";
			return;
		}

		errorBox.classList.add("hidden");
		errorBox.textContent = "";

		const subject = encodeURIComponent("Website Inquiry from " + nameVal);
		const body = encodeURIComponent(
			"Name: " + nameVal + "\nEmail: " + emailVal + "\n\n" + messageVal
		);
		const mailtoUrl = "mailto:tylerterrellwilliams715@gmail.com?subject=" + subject + "&body=" + body;

		successBox.innerHTML =
			'Validation passed. If your email app did not open automatically, <a href="' +
			mailtoUrl +
			'">click here to open your email draft</a>.';
		successBox.classList.remove("hidden");

		window.location.href = mailtoUrl;
	});
}
```[cite: 2]

Want to walk through uploading `FinalProject/` to GitHub Pages once you've saved all five files?