const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const sendButton = contactForm.querySelector('button[type="submit"]');
const emailConfigurations = new Map([
    ["personal", { serviceId: "service_ulypfqo", templateId: "template_etw7sok" }],
    ["university", { serviceId: "service_zw2p8px", templateId: "template_oe473kf" }],
]);

emailjs.init({
    publicKey: "SIVhECOE7q7umRQcf",
});

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const recipient = new FormData(contactForm).get("recipient");
    const emailConfiguration = typeof recipient === "string"
        ? emailConfigurations.get(recipient)
        : undefined;

    if (!emailConfiguration) {
        contactStatus.textContent = "Choose an inbox to send your message to.";
        return;
    }

    sendButton.disabled = true;
    contactStatus.textContent = "Sending...";

    try {
        await emailjs.sendForm(
            emailConfiguration.serviceId,
            emailConfiguration.templateId,
            contactForm
        );
        contactStatus.textContent = "Your message was sent.";
        contactForm.reset();
    } catch (error) {
        console.error("Unable to send contact form message.", error);
        contactStatus.textContent = "Unable to send your message. Please try again later.";
    } finally {
        sendButton.disabled = false;
    }
});
