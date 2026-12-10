import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FloatingActions } from "@/components/site/FloatingActions";
import { whatsapp } from "@/content/site";

describe("FloatingActions component", () => {
  it("renders the WhatsApp floating action link with correct phone and enquiry message", () => {
    const html = renderToString(<FloatingActions />);

    // Must render the WhatsApp link
    expect(html).toContain(whatsapp.href);
    expect(html).toContain("919965669509");
    expect(html).toContain("enquire");
  });
});

