const RECIPIENT = "andrewsacosta.aa@gmail.com";

type Field = HTMLInputElement | HTMLTextAreaElement;

const form = document.querySelector<HTMLFormElement>("#contact-form");
const formStatus = document.querySelector<HTMLElement>("#form-status");

function errorFor(field: Field): string {
  const value = field.value.trim();
  if (!value) return "This field is required.";
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter a valid email address.";
  }
  return "";
}

function validate(field: Field): boolean {
  const message = errorFor(field);
  const output = document.getElementById(`${field.id}-error`);
  if (output) output.textContent = message;
  field.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

if (form && formStatus) {
  // Con JavaScript usamos nuestros mensajes en lugar de los del navegador
  form.noValidate = true;
  const fields = Array.from(form.querySelectorAll<Field>("input, textarea"));

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      formStatus.textContent = "";
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length > 0) {
      formStatus.textContent = "";
      invalid[0].focus();
      return;
    }

    const [name, email, subject, message] = fields.map((field) => field.value.trim());
    const body = `${message}\n\n${name}\n${email}`;
    const url = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const link = document.createElement("a");
    link.href = url;
    link.textContent = "try again";
    formStatus.replaceChildren(
      "Your message is not sent yet: press send in your email app. If it did not open, ",
      link,
      ` or write to ${RECIPIENT}.`,
    );
    window.location.href = url;
  });
}