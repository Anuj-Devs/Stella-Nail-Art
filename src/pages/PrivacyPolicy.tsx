import LegalPage from "@/components/LegalPage";

const sections = [
  {
    heading: "Information We Collect",
    body: [
      "When you contact Stella Nail Studio or book an appointment, we may collect your name, phone number, email address, and details about the nail services you are interested in.",
      "We may also collect basic, non-identifying information such as browser type and pages visited, to help us improve our website experience.",
    ],
  },
  {
    heading: "How We Use Your Information",
    body: [
      "Your information is used only to respond to your enquiries, confirm and manage appointments, and share updates about our services.",
      "We never sell, rent, or trade your personal information to any third party.",
    ],
  },
  {
    heading: "Appointment & Communication",
    body: [
      "By sharing your phone number or email address, you agree that we may contact you regarding your booking, rescheduling, or service-related updates.",
      "You can ask us to stop contacting you at any time by writing to info@arthitservices.com.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "Our website may use cookies and similar technologies to remember your preferences and understand how visitors use the site.",
      "You can disable cookies in your browser settings at any time; some parts of the website may not function as intended after doing so.",
    ],
  },
  {
    heading: "Third-Party Links",
    body: [
      "Our website may contain links to third-party platforms such as WhatsApp, Instagram, Facebook, and Google Maps. We are not responsible for the privacy practices or content of those external websites.",
    ],
  },
  {
    heading: "Data Security",
    body: [
      "We take reasonable measures to protect the information you share with us. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Your Rights",
    body: [
      "You may request access to, correction of, or deletion of the personal information we hold about you by contacting us at info@arthitservices.com.",
    ],
  },
  {
    heading: "Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page along with the revised date.",
    ],
  },
];

const PrivacyPolicy = () => (
  <LegalPage
    eyebrow="Legal"
    title="Privacy"
    titleAccent="Policy"
    updated="December 2026"
    intro="At Stella Nail Studio, your privacy matters. This Privacy Policy explains what information we collect when you visit our website or book an appointment, how we use it, and the choices you have."
    sections={sections}
  />
);

export default PrivacyPolicy;
