import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LoadingScreen } from "@/components/site/LoadingScreen";

describe("LoadingScreen component", () => {
  it("renders the logo for the loading animation without text clutter", () => {
    const html = renderToString(<LoadingScreen />);

    // Must render the logo image
    expect(html).toContain('alt="Vige.Dr logo"');

    // Must not have text tags like h1, h2, h3, or p
    expect(html).not.toMatch(/<(h1|h2|h3|h4|p)>/i);
  });
});
