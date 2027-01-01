"""Optional local Chromium smoke test. Requires Python Playwright and Chromium; no external requests."""
import functools
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1] / "dist"
assert (root / "index.html").is_file(), "Run npm run build first"

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=root))
threading.Thread(target=server.serve_forever, daemon=True).start()
origin = f"http://127.0.0.1:{server.server_port}"
blocked = []
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None, headless=True,
            args=["--no-sandbox", "--disable-background-networking", "--disable-gpu"])
        for reduced in ("reduce", "no-preference"):
            context = browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion=reduced)
            def route_request(route):
                if route.request.url.startswith(origin + "/"):
                    route.continue_()
                else:
                    blocked.append(route.request.url)
                    route.abort()
            context.route("**/*", route_request)
            if reduced == "no-preference":
                context.add_init_script("""
                  const original = HTMLCanvasElement.prototype.getContext;
                  HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
                    return String(kind).startsWith('webgl') ? null : original.call(this, kind, ...args);
                  };
                """)
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            paths = []
            page.on("request", lambda request: paths.append(request.url))
            page.goto(origin)
            page.get_by_text("Visual demo · No real ordering or payment").wait_for()
            expected = "Static preview" if reduced == "reduce" else "3D is unavailable"
            page.get_by_text(expected, exact=False).wait_for()
            assert page.locator("canvas").count() == 0
            page.get_by_role("button", name="Coffee", exact=True).click()
            dialog = page.get_by_role("dialog")
            dialog.wait_for()
            assert page.evaluate("document.activeElement.getAttribute('aria-label')") == "Close menu"
            page.keyboard.press("Shift+Tab")
            assert page.evaluate("document.activeElement.textContent.trim()") == "Add demo selection"
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.getAttribute('aria-label')") == "Close menu"
            dialog.get_by_role("button", name="Add demo selection: Single Origin Pour-Over").click()
            dialog.get_by_text("Demo selections: 1.", exact=False).wait_for()
            page.keyboard.press("Escape")
            dialog.wait_for(state="detached")
            assert page.evaluate("document.activeElement.id") == "coffee-menu-button"
            page.get_by_role("button", name="Pastries", exact=True).click()
            page.get_by_text("Almond Croissant", exact=True).wait_for()
            page.get_by_role("button", name="Close menu").click()
            page.get_by_role("button", name="Clear", exact=True).click()
            page.get_by_text("Demo selections: 0", exact=True).wait_for()
            assert not any("/Scene-" in path for path in paths), paths
            assert not errors, errors
            context.close()
        assert not blocked, "Unexpected remote requests: " + repr(blocked)
        browser.close()
        print("PASS: reduced motion + unavailable WebGL mobile menu, keyboard/focus, demo counter; zero remote requests.")
finally:
    server.shutdown()
