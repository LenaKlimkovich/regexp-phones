import phoneValidator from "../basic";

test("8 (927) 000-00-00", () => {
  const phone = "8 (927) 000-00-00";
  phoneValidator(phone);
  expect(phoneValidator(phone)).toBe("+79270000000");
});


test("+7 960 000 00 00", () => {
  const phone = "+7 960 000 00 00";
  phoneValidator(phone);
  expect(phoneValidator(phone)).toBe("+79600000000");
});


test("+86 000 000 0000", () => {
  const phone = "+86 000 000 0000";
  phoneValidator(phone);
  expect(phoneValidator(phone)).toBe("+860000000000");
});

test("+79600000000", () => {
  const phone = "+79600000000";
  phoneValidator(phone);
  expect(phoneValidator(phone)).toBe("+79600000000");
});

test("79600000000", () => {
  const phone = "79600000000";
  phoneValidator(phone);
  expect(phoneValidator(phone)).toBe("+79600000000");
});
