export default function phoneValidator(phone) {
  const revised = phone.replace(/[\s()\-]+/g, "");

  if (/^8\d{10}$/.test(revised)) {
    return "+7" + revised.slice(1);
  }

  if (/^\d+$/.test(revised)) {
    return "+" + revised;
  }

  if (/^\+\d+$/.test(revised)) {
    return revised;
  }
}
