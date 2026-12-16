import { PageFrame, PageFrameProps } from "./types"
import HeaderConstructor from "../Header"
import { pathToRoot } from "../../util/path"

const Header = HeaderConstructor()

// Top navigation: six tabs. Paths are relative to the site root, so links work at any
// address (GitHub Pages subpath, a custom domain, or localhost). Blocks are reached from Home.
// Every tab belongs to a course: Foundations of Medicine lives under /fom/ and Principles of
// Medicine under /pom/. The tabs point at the course of the page you are on.
const COURSES: [string, string, string, string][] = [
  ["fom", "Foundations of Medicine", "Foundations", "FoM"],
  ["pom", "Principles of Medicine", "Principles", "PoM"],
]
function courseOf(slug: string): string {
  return slug.startsWith("pom/") ? "pom" : "fom"
}
const ICONS: Record<string, string> = {
  home: "M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z",
  bank: "M4 6h10M4 12h10M4 18h10M17 5.5l1.5 1.5 3-3M17 11.5l1.5 1.5 3-3",
  tests: "M7 4h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 4V3h6v1M9 10h6M9 14h6M9 18h3",
  flagged: "M5 21V4M5 4h11l-2 4 2 4H5",
  flow: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  prog: "M3 20h18M6 20v-6M11 20V8M16 20v-9M20 4l-5 5-4-3-5 5",
}
const NAV: [string, string, string, string][] = [
  ["home", "Home", "", "Home: blocks, flowcharts and your progress"],
  ["bank", "Question bank", "question-bank/", "Every question in one bank. Filter by block, week and source"],
  ["tests", "Practice tests", "practice-tests/", "Exam-style practice tests for each block"],
  ["flow", "Flowcharts", "flowcharts/", "Every workup map, with zoom, print and PDF"],
  ["flagged", "Flagged", "flagged/", "Questions you flagged to review"],
  ["prog", "Progress", "progress/", "Your streak, accuracy and every session"],
]

// The Flagged tab shows how many questions are flagged. Quizzes write the list to
// localStorage ("differential-anki"), so the count updates as soon as you flag one.
// Flags from both courses share that list. Principles question ids start with "pom-", so the
// count only shows this course's flags. The script also remembers the course you last opened.
const ANKI_COUNT = `(function(){
  var nav=document.querySelector(".site-nav"), c=nav&&nav.getAttribute("data-course");
  if(!c) return;
  try{ localStorage.setItem("nexus-course", c); }catch(e){}
  var pick=document.querySelector(".course-pick");
  if(pick){
    document.addEventListener("click", function(e){ if(pick.open && !pick.contains(e.target)) pick.open=false; });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape" && pick.open){ pick.open=false; pick.querySelector("summary").focus(); } });
  }
  function mine(x){ var p=String(x&&x.id||"").indexOf("pom-")===0; return c==="pom"?p:!p; }
  function n(){ try{ var d=JSON.parse(localStorage.getItem("differential-anki")||"null"); return d&&d.cards?d.cards.filter(mine).length:0; }catch(e){ return 0; } }
  function show(){ var el=document.getElementById("anki-count"); if(!el) return; var k=n(); el.textContent=k?String(k):""; el.hidden=!k; }
  show(); addEventListener("storage", show); addEventListener("pageshow", show);
})();`

// The tab for the page you are on. Block pages and their flowcharts and notes sit under Home.
function activeTab(full: string): string {
  const slug = full.replace(/^(fom|pom)\//, "")
  if (slug.startsWith("flagged/")) return "flagged"
  if (slug.startsWith("progress/")) return "prog"
  if (slug.startsWith("question-bank/") || /^block-\d+\/question-bank\//.test(slug)) return "bank"
  if (slug.startsWith("practice-tests/") || slug.includes("/practice-tests/")) return "tests"
  if (slug.startsWith("flowcharts/") || slug.includes("/flowcharts/")) return "flow"
  return "home"
}

/**
 * Nexus site frame: no sidebars, a top bar for navigation, search and
 * theme toggle, full-width content, and a site footer with credits and a
 * disclaimer.
 */
export const DifferentialFrame: PageFrame = {
  name: "differential",
  render({ componentData, header, beforeBody, pageBody: Content, afterBody, footer }: PageFrameProps) {
    const year = new Date().getFullYear()
    const root = pathToRoot(componentData.fileData.slug!)
    const [First, ...rest] = header
    const slug = componentData.fileData.slug ?? ""
    const current = activeTab(slug)
    const course = courseOf(slug)
    const chooser = slug === "index"
    const cur = COURSES.find(([id]) => id === course)!
    // The same tab in the other course, so switching keeps you on Flowcharts or Progress.
    const tabPath = (NAV.find(([key]) => key === current) ?? NAV[0])[2]
    return (
      <>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&display=swap"
        />
        <div class="center full-width differential">
          <div class="page-header">
            <Header {...componentData}>
              {First && <First {...componentData} />}
              {!chooser && (
                <details class="course-pick">
                  <summary title={`Course: ${cur[1]}`}>
                    <span class="cp-long">{cur[2]}</span>
                    <span class="cp-short">{cur[3]}</span>
                  </summary>
                  <ul class="cp-menu">
                    {COURSES.map(([id, name]) => (
                      <li>
                        <a href={`${root}/${id}/${tabPath}`} class={id === course ? "on" : undefined} aria-current={id === course ? "true" : undefined}>
                          {name}
                        </a>
                      </li>
                    ))}
                    <li class="cp-all">
                      <a href={`${root}/#courses`}>All courses</a>
                    </li>
                  </ul>
                </details>
              )}
              {!chooser && <nav class="site-nav" aria-label="Main" data-course={course}>
                <ul>
                  {NAV.map(([key, label, path, hint]) => (
                    <li>
                      <a
                        href={`${root}/${course}/${path}`}
                        class={`${key}${key === current ? " active" : ""}`}
                        title={hint}
                        aria-current={key === current ? "page" : undefined}
                      >
                        <svg class="nav-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d={ICONS[key]} />
                        </svg>
                        <span class="nav-lbl">
                          <span class="nav-long">{label}</span>
                          <span class="nav-short">{key === "bank" ? "Bank" : key === "tests" ? "Tests" : key === "flow" ? "Maps" : label}</span>
                        </span>
                        {key === "flagged" && <span class="anki-count" id="anki-count" hidden></span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>}
              {rest.map((HeaderComponent) => (
                <HeaderComponent {...componentData} />
              ))}
            </Header>
            <div class="popover-hint">
              {beforeBody.map((BodyComponent) => (
                <BodyComponent {...componentData} />
              ))}
            </div>
          </div>
          <Content {...componentData} />
          <div class="page-footer">
            {afterBody.map((BodyComponent) => (
              <BodyComponent {...componentData} />
            ))}
          </div>
          {footer.map((FooterComponent) => (
            <FooterComponent {...componentData} />
          ))}
          <script dangerouslySetInnerHTML={{ __html: ANKI_COUNT }} />
          <footer class="site-footer">
            <p class="credit">
              Built by <strong>Yazdaan Ahmad</strong> and <strong>Mohammad Essa</strong>, Schulich School of Medicine
              &amp; Dentistry, MD Class of 2030. © {year}
            </p>
            <p class="disclaimer">
              For study use only. This site is not medical advice and is not an official Schulich or
              Western University resource. Questions and notes come from student summaries and practice
              quizzes and might contain errors. Always check against your lectures, course materials and
              current guidelines.
            </p>
          </footer>
        </div>
      </>
    )
  },
}
