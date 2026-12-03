"""Local-only Chromium flow. Start Next with NEXT_PUBLIC_USE_MOCK=true first."""
import os
from playwright.sync_api import sync_playwright,expect
SITE=os.environ.get("FSTUDENT_BROWSER_BASE","http://127.0.0.1:4422")
BROWSER=os.environ.get("FSTUDENT_CHROMIUM","/tmp/chromium")
def select(page, field, choice):
    page.get_by_role("combobox",name=field,exact=True).click()
    option=page.locator(".ant-select-dropdown:visible .ant-select-item-option").filter(has_text=choice)
    expect(option.first).to_be_visible(timeout=16000)
    option.first.click()
    page.keyboard.press("Escape")
def type_input(page, name, value):
    page.locator(f'input[id="{name}"],textarea[id="{name}"]').fill(value)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=BROWSER,args=["--no-sandbox","--disable-gpu"])
    page=browser.new_page(viewport={"width":1430,"height":920})
    page.set_default_timeout(16000)
    errors=[]
    outbound_gateway_requests=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    def isolate(route):
        url=route.request.url
        if not url.startswith(SITE+"/"):
            if "/fstudent-backend/" in url or "/auth/api/" in url:
                outbound_gateway_requests.append(url)
            return route.abort()
        if "/fstudent-backend/" in url or "/auth/api/" in url:
            outbound_gateway_requests.append(url)
            return route.abort()
        return route.continue_()
    page.route("**/*",isolate)
    assert page.goto(SITE+"/en",timeout=90000).status==200
    assert page.goto(SITE+"/en/about",timeout=90000).status==200
    assert page.goto(SITE+"/en/study-finder",timeout=90000).status==200
    page.get_by_role("button",name="Information technology",exact=True).click()
    select(page,"Degree","Bachelor")
    select(page,"Field of study","Computer Science")
    select(page,"Branch","Istanbul demo campus")
    select(page,"Semester","Fall intake")
    select(page,"Country","Türkiye")
    select(page,"Province","Istanbul")
    page.get_by_role("button",name="Search",exact=True).click()
    expect(page.get_by_role("heading",name="Istanbul demo campus",exact=True)).to_be_visible()
    print("PASS contextual study finder cascade")
    page.goto(SITE+"/en/study-finder/detail/1002",timeout=90000)
    expect(page.get_by_text("Electrical Engineering",exact=True).first).to_be_visible()
    assert page.goto(SITE+"/en/branches",timeout=90000).status==200
    expect(page.get_by_text("Dubai demo campus",exact=True).first).to_be_visible()
    print("PASS another course detail and international branches")
    page.goto(SITE+"/fa/study-finder",timeout=90000)
    page.get_by_role("button",name="فناوری اطلاعات",exact=True).click()
    select(page,"مدرک","کارشناسی")
    assert page.locator("html").get_attribute("dir")=="rtl"
    print("PASS Persian RTL")
    page.goto(SITE+"/en/login",timeout=90000)
    page.get_by_role("button",name="Try the sample account",exact=True).click()
    page.wait_for_url("**/profile**",timeout=40000)
    expect(page.get_by_text("Pre-registration",exact=True).first).to_be_visible()
    print("PASS mock profile")
    page.goto(SITE+"/en/apply?id=1001",timeout=90000)
    select(page,"Degree","High school diploma")
    select(page,"Field of study","Mathematics and Physics")
    select(page,"Country of study","Iran")
    type_input(page,"gpa","17")
    type_input(page,"diplomaGpa","17")
    type_input(page,"issuingInstitution","Fictional Example School")
    select(page,"Citizenship","Iranian")
    select(page,"Country of residence","Turkey")
    type_input(page,"passportNumber","DEMO_ONLY")
    page.get_by_role("button",name="Next Step",exact=True).click()
    page.get_by_role("button",name="Use sample documents and continue").click()
    expect(page.get_by_text("Overview",exact=True).last).to_be_visible()
    page.get_by_role("button",name="Confirm",exact=True).click()
    page.wait_for_url("**/profile**")
    print("PASS application, local sample documents and overview")
    page.goto(SITE+"/en/apply?step=2&requestId=1001",timeout=90000)
    select(page,"Marital status","Single")
    select(page,"Religion","Prefer not to say")
    type_input(page,"fatherName","Demo Parent")
    select(page,"Father's nationality","Iran")
    select(page,"Province or state of residence","Istanbul")
    select(page,"City of residence","Kadıköy")
    type_input(page,"postalCode","00000")
    type_input(page,"residentialAddress","Fictional Demo Address")
    page.get_by_role("button",name="Next Step",exact=True).click()
    type_input(page,"saorgCode","DEMO")
    page.get_by_role("button",name="Submit",exact=True).click()
    page.get_by_role("button",name="Simulate payment").click()
    page.wait_for_url("**/profile**")
    print("PASS selected country-specific pre-registration and simulated payment")
    assert not outbound_gateway_requests, outbound_gateway_requests
    assert not errors, errors
