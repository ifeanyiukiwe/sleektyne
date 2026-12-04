import { checkPostcode } from "@/lib/coverage";

export type QuoteValues = {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  message: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteValues, string>>;

export function validateQuote(v: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};

  if (v.name.trim().length < 2) {
    errors.name = "Enter your full name";
  }

  const phone = v.phone.replace(/[\s()-]/g, "");
  if (!/^(0\d{9,10}|\+44\d{9,10})$/.test(phone)) {
    errors.phone = "Enter a UK phone number, like 07123 456789";
  }

  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    errors.email = "Enter an email address like name@example.com";
  }

  if (checkPostcode(v.postcode).status === "invalid") {
    errors.postcode = "Enter a full UK postcode, like NE61 2AB";
  }

  if (!v.service) {
    errors.service = "Choose the service you need";
  }

  if (v.message.trim().length < 10) {
    errors.message = "Tell us a little about the problem";
  }

  return errors;
}
