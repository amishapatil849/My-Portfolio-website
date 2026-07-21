const form = document.getElementById("appointmentForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    alert(
        "Appointment request submitted successfully!"
    );

    form.reset();
});