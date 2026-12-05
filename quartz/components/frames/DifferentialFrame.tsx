import { PageFrame, PageFrameProps } from "./types"
import HeaderConstructor from "../Header"
import { pathToRoot } from "../../util/path"

const Header = HeaderConstructor()

// Top navigation: one link per block. Paths are relative to the site root,
// so links work at any address (GitHub Pages subpath, a custom domain, or localhost).
const NAV: [string, string, number][] = [
  ["Early life and foundations", "fom/block-1/", 1],
  ["Screening, cancer, aging and prescribing", "fom/block-2/", 2],
  ["Hematology", "fom/block-3/", 3],
  ["Infection and immunity", "fom/block-4/", 4],
]

// The Flagged tab shows how many questions are flagged. Quizzes write the list to
// localStorage ("differential-anki"), so the count updates as soon as you flag one.
const ANKI_COUNT = `(function(){
  function n(){ try{ var d=JSON.parse(localStorage.getItem("differential-anki")||"null"); return d&&d.cards?d.cards.length:0; }catch(e){ return 0; } }
  function show(){ var el=document.getElementById("anki-count"); if(!el) return; var k=n(); el.textContent=k?String(k):""; el.hidden=!k; }
  show(); addEventListener("storage", show); addEventListener("pageshow", show);
})();`

// The block you are in is highlighted, including on its quiz and flowchart pages.
function activeTab(slug: string): string | undefined {
  if (slug.startsWith("flagged/")) return "flagged/"
  return NAV.find(([, path]) => slug.startsWith(path))?.[1]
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
              <nav class="site-nav" aria-label="Main">
                <ul>
                  <li>
                    <a
                      href={`${root}/`}
                      class={slug === "index" ? "home active" : "home"}
                      title="Home: all blocks and your progress"
                      aria-current={slug === "index" ? "page" : undefined}
                    >
                      <svg class="nav-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />
                      </svg>
                      <span class="nav-lbl">Home</span>
                    </a>
                  </li>
                  {NAV.map(([name, path, b]) => (
                    <li>
                      <a
                        href={`${root}/${path}`}
                        data-b={b}
                        aria-label={`Block ${b}: ${name}`}
                        title={`Block ${b}: ${name}`}
                        class={path === current ? "active" : undefined}
                        aria-current={path === current ? "page" : undefined}
                      >
                        <span class="nav-lbl">
                          <span class="nav-word">Block </span>
                          {b}
                        </span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={`${root}/flagged/`}
                      class={current === "flagged/" ? "anki active" : "anki"}
                      title="Questions you flagged to review"
                      aria-current={current === "flagged/" ? "page" : undefined}
                    >
                      <svg class="nav-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
                      </svg>
                      <span class="nav-lbl">Flagged</span>
                      <span class="anki-count" id="anki-count" hidden></span>
                    </a>
                  </li>
                </ul>
              </nav>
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
