$(document).ready(function () {
    // 1. Automatically set the current year in the footer
    const currentYear = new Date().getFullYear();
    $("#year").text(currentYear);

    // 2. Automatically set today's date on the Bio-data page
    if ($("#todayDate").length) {
        const today = new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
        $("#todayDate").text(today);
    }

    // 3. Smooth fade-in animation for cards on page load
    $(".card").hide().fadeIn(500);

    // 4. Print button functionality on the Resume page
    $("#printResume").click(function () {
        window.print();
    });

    // 5. Contact Form submission handling
    $("#contactForm").submit(function (event) {
        event.preventDefault(); // Prevent page reload

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();

        if (name && email && message) {
            $("#formResponse")
                .html(`<strong>Thank you, ${name}!</strong> Your message has been received. I will reply to <em>${email}</em> soon.`)
                .slideDown();

            // Clear the form fields
            $("#contactForm")[0].reset();
        }
    });
});