from playwright.sync_api import sync_playwright, expect
with sync_playwright() as p:
    with p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--use-gl=angle","--use-angle=swiftshader"]) as browser:
        context=browser.new_context(permissions=["microphone"])
        page=context.new_page()
        page.goto("http://127.0.0.1:4173/HG_Film_Producer/editing-room.html?room=cinema")
        page.locator("#recordDialogue summary").click()
        expect(page.locator("#micStartA")).to_be_enabled(timeout=15000)
        page.locator("#micStartA").click()
        expect(page.locator("#micStopA")).to_be_visible(timeout=15000)
        page.wait_for_timeout(1200)
        page.locator("#micStopA").click()
        page.wait_for_function("FilmWorkRecordedInfo().A?.duration>0",timeout=15000)
        expect(page.locator("#recordNameA")).to_contain_text("Mikrofon A")
        print("PASS microphone permission, recording, stop and decode",flush=True)
