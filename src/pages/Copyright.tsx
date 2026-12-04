import LegalPage from "@/components/LegalPage";

const sections = [
  {
    heading: "Copyright Ownership",
    body: [
      "All content on this website — including text, photographs, nail art images, graphics, logos, and the overall design — is the property of Stella Nail Studio unless otherwise stated, and is protected by applicable copyright laws.",
    ],
  },
  {
    heading: "Permitted Use",
    body: [
      "You may view, download, and print pages from this website for personal, non-commercial use only, provided you do not remove any copyright or proprietary notices.",
    ],
  },
  {
    heading: "Restrictions",
    body: [
      "You may not copy, reproduce, republish, distribute, sell, or exploit any content from this website for commercial purposes without prior written permission from Stella Nail Studio.",
      "You may not use our studio name, logo, or images in a way that suggests endorsement or partnership without our consent.",
    ],
  },
  {
    heading: "Image & Client Content",
    body: [
      "Photographs of nail designs created at our studio are shared for portfolio and promotional purposes. If you appear in any image and would like it removed, please contact us and we will act promptly.",
    ],
  },
  {
    heading: "Trademarks",
    body: [
      "Stella Nail Studio and its logo are our identifiers. All other brand names and product names referenced on this website belong to their respective owners.",
    ],
  },
  {
    heading: "Reporting Infringement",
    body: [
      "If you believe any material on this website infringes your copyright, please write to info@arthitservices.com with the details so we can review and take appropriate action.",
    ],
  },
  {
    heading: "Changes to This Notice",
    body: [
      "We may revise this Copyright Notice at any time. The latest version will always be available on this page.",
    ],
  },
];

const Copyright = () => (
  <LegalPage
    eyebrow="Legal"
    title="Copyright"
    updated="December 2026"
    intro="This Copyright Notice explains the ownership of the content published on the Stella Nail Studio website and the terms under which it may be used."
    sections={sections}
  />
);

export default Copyright;
