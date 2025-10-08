


        function nextPage(event) {
            event.preventDefault(); // Prevent form submission
            if (validateForm()) {
                window.location.href = "6.address.html"; // Replace with the next page URL
            }
        }

        function validateForm(event) {
            let isValid = true;

            // Father's Name validation
            const fatherName = document.getElementById("fatherName");
            if (!fatherName.value.trim()) {
                document.getElementById("fatherError").classList.remove("hidden");
                isValid = false;
            } else {
                document.getElementById("fatherError").classList.add("hidden");
            }

            // Mother's Name validation
            const motherName = document.getElementById("motherName");
            if (!motherName.value.trim()) {
                document.getElementById("motherError").classList.remove("hidden");
                isValid = false;
            } else {
                document.getElementById("motherError").classList.add("hidden");
            }

            // Gender validation
            const gender = document.querySelector('input[name="gender"]:checked');
            if (!gender) {
                document.getElementById("genderError").classList.remove("hidden");
                isValid = false;
            } else {
                document.getElementById("genderError").classList.add("hidden");
            }

            return isValid;
        }

        function goBack() {
            window.location.href = "4.trdseg.html"; // Replace with your desired URL for "Back"
        }
        function logOut() {
            window.location.href="1.page.html"
            // Logic for going back to the previous page
        }