/* Easy Apply teardown prototype.
   Six moments of the flow, rendered twice: the current flow and the proposed one.
   Plain JS, no dependencies. */

const MOMENTS = [
  {
    id: 'results',
    beforeStep: 'Step 1 of 6 · search results',
    afterStep: 'Moment 1 · search results',
    caption:
      'Same search, same postings. On the left, the two facts that decide whether an application is worth starting, the years required and whether you already applied, are not on the card. On the right they are. Nothing is hidden and nothing is filtered: the card gains a line.',
    before: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">product manager &middot; remote</span></div>
      <div class="listhead">1,000+ results &middot; Remote</div>
      <article class="job-card" data-title="Associate Product Manager, Northwind Labs">
        <h3 class="card-title">Associate Product Manager</h3>
        <p class="meta">Northwind Labs &middot; Remote</p>
        <p class="meta muted tiny">Promoted &middot; Easy Apply</p>
      </article>
      <article class="job-card" data-title="Product Manager, Halvard Systems">
        <h3 class="card-title">Product Manager</h3>
        <p class="meta">Halvard Systems &middot; Remote</p>
        <p class="meta muted tiny">Easy Apply</p>
      </article>
      <article class="job-card" data-title="Product Analyst to APM, Kestrel">
        <h3 class="card-title">Product Analyst (APM track)</h3>
        <p class="meta">Kestrel &middot; Remote</p>
        <p class="meta muted tiny">Easy Apply</p>
      </article>
      <div class="toast" id="sel-note">Click a card. In my session, the selection did not always change on the first click.</div>
      <div class="mocknote">Mock postings for the demo. The years, question counts and dates are illustrative, not measured.</div>
    `,
    after: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">product manager &middot; remote</span></div>
      <div class="listhead">1,000+ results &middot; Remote &middot; sorted the same way</div>
      <article class="job-card">
        <h3 class="card-title">Associate Product Manager</h3>
        <p class="meta">Northwind Labs &middot; Remote</p>
        <div class="chips">
          <span class="chip good">0-2 yrs</span>
          <span class="chip">2 questions &middot; ~3 min</span>
          <span class="chip warn">written answer</span>
        </div>
      </article>
      <article class="job-card dim">
        <h3 class="card-title">Product Manager</h3>
        <p class="meta">Halvard Systems &middot; Remote</p>
        <div class="chips">
          <span class="chip bad">3+ yrs required</span>
          <span class="chip">applied 9 Dec</span>
          <span class="chip">show anyway</span>
        </div>
      </article>
      <article class="job-card">
        <h3 class="card-title">Product Analyst (APM track)</h3>
        <p class="meta">Kestrel &middot; Remote</p>
        <div class="chips">
          <span class="chip good">0-2 yrs</span>
          <span class="chip">0 questions &middot; ~1 min</span>
        </div>
      </article>
      <div class="toast ok">The card tells you what the flow will cost before you spend it.</div>
      <div class="mocknote">Mock postings for the demo. The years, question counts and dates are illustrative, not measured.</div>
    `,
    mountBefore(root) {
      const cards = Array.from(root.querySelectorAll('.job-card'));
      const note = root.querySelector('#sel-note');
      let armed = null;
      cards.forEach((card) => {
        card.addEventListener('click', () => {
          const prev = root.querySelector('.job-card.selected');
          if (armed === card) {
            if (prev) prev.classList.remove('selected');
            card.classList.add('selected');
            note.className = 'toast ok';
            note.textContent = 'Selected: ' + card.dataset.title;
            armed = null;
            return;
          }
          armed = card;
          note.className = 'toast';
          note.textContent = 'Selection did not change. Click the same card again.';
        });
      });
    }
  },

  {
    id: 'detail',
    beforeStep: 'Step 2 of 6 · job detail',
    afterStep: 'Moment 2 · job detail, with a preflight',
    caption:
      'The requirement is in the description, several lines down, and the "already applied" state is a small line near the button. The proposed version reads the posting and the applicant record before the click and says what the application will ask.',
    before: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">product manager &middot; remote</span></div>
      <div class="screen">
        <h2 class="screen-title">Product Manager</h2>
        <p class="meta">Halvard Systems &middot; Remote &middot; Full-time</p>
        <p class="meta muted tiny" style="margin-top:6px;">Posted 3 days ago &middot; 47 applicants</p>
        <div style="margin:14px 0 16px;"><button class="btn wide" type="button">Easy Apply</button></div>
        <div class="section-label">About the role</div>
        <p class="meta" style="line-height:1.6;">You will own the roadmap for our workflow products, work with design and engineering on discovery, and turn customer interviews into a prioritised backlog. You will report to the Head of Product.</p>
        <div class="section-label">What we are looking for</div>
        <p class="meta" style="line-height:1.6;">3+ years of experience in product management, ideally in B2B software. Strong written communication. Comfortable running discovery with enterprise customers. Experience with analytics tooling is a plus.</p>
        <p class="meta muted tiny" style="margin-top:14px;">You applied to this job on 9 Dec 2026.</p>
      </div>
    `,
    after: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">product manager &middot; remote</span></div>
      <div class="screen">
        <h2 class="screen-title">Product Manager</h2>
        <p class="meta">Halvard Systems &middot; Remote &middot; Full-time</p>
        <div class="notice warn" style="margin-top:14px;">
          <strong>This one probably is not for you.</strong>
          The posting asks for 3+ years of product management experience. Your profile has 0 years of full-time experience and a freelance record. You can still apply.
        </div>
        <div class="section-label">What this application will ask</div>
        <div class="row"><span class="k">Profile fields</span><span class="v">6, already filled</span></div>
        <div class="row"><span class="k">Screening questions</span><span class="v">2</span></div>
        <div class="row"><span class="k">Written answer</span><span class="v">1 <em>about 150 words</em></span></div>
        <div class="row"><span class="k">Already applied</span><span class="v">9 Dec 2026</span></div>
        <div class="row"><span class="k">Estimated time</span><span class="v">~3 min</span></div>
        <div class="btnrow" style="padding:16px 0 0;">
          <button class="btn after" type="button">Apply with saved answers</button>
          <button class="btn outline" type="button">Show me similar roles I fit</button>
        </div>
        <p class="meta muted tiny" style="margin-top:12px;">Nothing is hidden from you: the posting stays in the results and the label never removes it.</p>
      </div>
    `
  },

  {
    id: 'form',
    beforeStep: 'Step 3 of 6 · page 1 of the form',
    afterStep: 'Moment 3 · one review screen',
    caption:
      'The current flow spends six screens confirming facts it already holds. The proposed one puts the profile-derived fields on a single review screen, labelled with where they came from, and keeps the employer\'s own questions as the part that needs attention.',
    before: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Easy Apply</span></div>
      <div class="steprail"><span>1 of 6</span><div class="bar"><span style="width:16%"></span></div></div>
      <div class="screen">
        <h2 class="screen-title">Contact info</h2>
        <p class="meta muted tiny" style="margin-bottom:14px;">Fields marked with an asterisk are required.</p>
        <div class="field"><label>Email address *</label><div class="input filled">singh.aditya8213@gmail.com</div></div>
        <div class="field"><label>Phone country code *</label><div class="input filled">India (+91)</div></div>
        <div class="field"><label>Mobile phone number *</label><div class="input filled">8810202799</div></div>
        <div class="field"><label>Full name *</label><div class="input filled">Aditya Singh</div></div>
        <div class="btnrow" style="padding:8px 0 0;"><button class="btn wide" type="button">Next</button></div>
        <p class="meta muted tiny" style="margin-top:12px;">5 more pages after this one.</p>
      </div>
    `,
    after: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Review application</span></div>
      <div class="steprail"><span>1 screen</span><div class="bar after"><span style="width:100%"></span></div></div>
      <div class="screen">
        <h2 class="screen-title">Review and send</h2>
        <p class="meta muted tiny" style="margin-bottom:6px;">Northwind Labs &middot; Associate Product Manager</p>
        <div class="section-label">From your profile</div>
        <div class="row"><span class="k">Name</span><span class="v">Aditya Singh <em>edit</em></span></div>
        <div class="row"><span class="k">Email</span><span class="v">singh.aditya8213@gmail.com <em>edit</em></span></div>
        <div class="row"><span class="k">Phone</span><span class="v">+91 8810202799 <em>edit</em></span></div>
        <div class="row"><span class="k">Location</span><span class="v">New Delhi, India <em>edit</em></span></div>
        <div class="row"><span class="k">Resume</span><span class="v">AI developer track <em>change</em></span></div>
        <div class="section-label">This employer asks</div>
        <div class="row"><span class="k">Years of experience</span><span class="v">0 <em>answered</em></span></div>
        <div class="row"><span class="k">Work authorisation</span><span class="v">Yes <em>answered</em></span></div>
        <div class="section-label">Written answer</div>
        <div class="row"><span class="k">"Tell us about something you built"</span><span class="v">Draft, 0 words <em>needs you</em></span></div>
        <div class="btnrow" style="padding:16px 0 0;"><button class="btn after wide" type="button">Continue to the written answer</button></div>
      </div>
    `
  },

  {
    id: 'question',
    beforeStep: 'Step 4 of 6 · screening question',
    afterStep: 'Moment 4 · the question, with the requirement next to it',
    caption:
      'Same question, different context. Mid-flow on the left, the applicant has no idea the posting asks for 3+ years until the recruiter rejects them. On the right the mismatch is shown at the moment of answering, with a way out that is not "abandon the tab".',
    before: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Easy Apply</span></div>
      <div class="steprail"><span>4 of 6</span><div class="bar"><span style="width:66%"></span></div></div>
      <div class="screen">
        <h2 class="screen-title">Additional questions</h2>
        <p class="meta muted tiny" style="margin-bottom:16px;">Your answers will be shared with the employer.</p>
        <p class="q">How many years of experience do you have with product roadmaps?</p>
        <div class="field"><label>Your answer *</label><div class="input">Select an option</div></div>
        <p class="q" style="margin-top:18px;">Are you authorised to work in the country of this role?</p>
        <div class="field"><label>Your answer *</label><div class="input">Yes</div></div>
        <div class="btnrow" style="padding:8px 0 0;"><button class="btn wide" type="button">Next</button></div>
        <p class="meta muted tiny" style="margin-top:12px;">2 more pages after this one.</p>
      </div>
    `,
    after: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Review application</span></div>
      <div class="steprail"><span>2 of 3 &middot; questions</span><div class="bar after"><span style="width:60%"></span></div></div>
      <div class="screen">
        <h2 class="screen-title">One question needs a decision</h2>
        <div class="notice warn">
          <strong>This posting asks for 3+ years.</strong>
          You are about to answer 0. That is allowed, and it is also the most likely reason this application will not be read.
        </div>
        <p class="q">How many years of experience do you have with product roadmaps?</p>
        <div class="field"><label>Your answer</label><div class="input">Less than 1 year</div></div>
        <p class="q" style="margin-top:16px;">Are you authorised to work in the country of this role?</p>
        <div class="field"><label>Your answer</label><div class="input">Yes</div></div>
        <div class="btnrow" style="padding:12px 0 0;">
          <button class="btn outline small" type="button">Skip this posting</button>
          <button class="btn after small" type="button">See roles asking for 0-2 yrs</button>
        </div>
        <p class="meta muted tiny" style="margin-top:12px;">Skipping costs nothing: the application is not sent and the posting is marked seen.</p>
      </div>
    `
  },

  {
    id: 'essay',
    beforeStep: 'Step 5 of 6 · written answer',
    afterStep: 'Moment 5 · written answer, announced and saved',
    caption:
      'This is the screen that cost me the application. The highest-effort field in the flow arrives unannounced, unsaved and unsupported, on the second to last page. The proposed version announces it at the top, saves as it is typed, and lets an answer be started from one already written.',
    before: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Easy Apply</span></div>
      <div class="steprail"><span>5 of 6</span><div class="bar"><span style="width:83%"></span></div></div>
      <div class="screen">
        <h2 class="screen-title">Additional questions</h2>
        <p class="q" style="margin-top:14px;">Tell us about something you built.</p>
        <p class="meta muted tiny" style="margin-bottom:8px;">Your answer will be shared with the employer.</p>
        <textarea class="mock" placeholder="Type your answer"></textarea>
        <p class="meta muted tiny" style="margin-top:8px;">No word limit shown. Nothing is saved if you go back.</p>
        <div class="btnrow" style="padding:14px 0 0;"><button class="btn wide" type="button">Next</button></div>
        <p class="meta muted tiny" style="margin-top:12px;">You are on page 5 of 6. This question was not mentioned on any earlier page.</p>
      </div>
    `,
    after: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Written answer</span></div>
      <div class="steprail"><span>3 of 3 &middot; written answer</span><div class="bar after"><span style="width:90%"></span></div></div>
      <div class="screen">
        <h2 class="screen-title">Tell us about something you built</h2>
        <p class="meta muted tiny">Northwind Labs &middot; 150-200 words &middot; you were told about this on the job card</p>
        <div class="chips" style="margin:12px 0 4px;">
          <span class="chip">Start from a previous answer</span>
          <span class="chip">What a good answer covers</span>
        </div>
        <ul class="hints">
          <li>What it was, in one line, and who used it.</li>
          <li>What you decided, and what you chose not to do.</li>
          <li>What changed after it shipped.</li>
        </ul>
        <textarea class="mock" id="essay" placeholder="Start typing. It saves as you go." style="margin-top:12px;"></textarea>
        <div class="counter"><span id="words">0 words</span><span class="saved" id="saved">Autosaves as you type</span></div>
        <div class="btnrow" style="padding:12px 0 0;"><button class="btn after wide" type="button">Send application</button></div>
        <p class="meta muted tiny" style="margin-top:12px;">Going back keeps the draft. Reusing an answer opens it in edit mode, so it cannot be sent untouched.</p>
      </div>
    `,
    mountAfter(root) {
      const box = root.querySelector('#essay');
      const words = root.querySelector('#words');
      const saved = root.querySelector('#saved');
      let timer = null;
      if (!box) return;
      box.addEventListener('input', () => {
        const n = box.value.trim() ? box.value.trim().split(/\s+/).length : 0;
        words.textContent = n + (n === 1 ? ' word' : ' words');
        saved.textContent = 'Saving...';
        clearTimeout(timer);
        timer = setTimeout(() => {
          saved.textContent = 'Draft saved just now';
        }, 600);
      });
    }
  },

  {
    id: 'done',
    beforeStep: 'Step 6 of 6 · confirmation',
    afterStep: 'Moment 6 · confirmation with a record',
    caption:
      'Both panes end with a sent application. The difference is what the applicant can see afterwards: the current flow gives a confirmation, the proposed one gives a record of what was sent, which is what you need when a recruiter replies three weeks later and you cannot remember which resume you used.',
    before: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Easy Apply</span></div>
      <div class="done">
        <div class="tick">&#10003;</div>
        <h2 class="screen-title">Your application was sent to Halvard Systems.</h2>
        <p class="meta muted" style="margin-top:8px;">The employer will contact you if they would like to move forward.</p>
      </div>
      <div class="btnrow"><button class="btn outline wide" type="button">Done</button></div>
      <div class="mocknote">No record of what was sent, which resume, or what was written.</div>
    `,
    after: `
      <div class="appbar"><span class="logo">in</span><span class="searchbar">Applied</span></div>
      <div class="done">
        <div class="tick">&#10003;</div>
        <h2 class="screen-title">Sent to Northwind Labs.</h2>
        <p class="meta muted" style="margin-top:8px;">13 Dec 2026, 2:12 pm &middot; Associate Product Manager</p>
      </div>
      <div class="screen">
        <div class="section-label">What was sent</div>
        <div class="row"><span class="k">Profile</span><span class="v">6 fields <em>as reviewed</em></span></div>
        <div class="row"><span class="k">Questions</span><span class="v">2 answers</span></div>
        <div class="row"><span class="k">Written answer</span><span class="v">168 words <em>view</em></span></div>
        <div class="row"><span class="k">Resume</span><span class="v">AI developer track <em>view</em></span></div>
        <div class="btnrow" style="padding:16px 0 0;"><button class="btn outline small" type="button">Track this application</button><button class="btn outline small" type="button">Reuse the answer</button></div>
        <p class="meta muted tiny" style="margin-top:12px;">The draft stays available for the next posting that asks something similar.</p>
      </div>
    `
  }
];

const beforeBody = document.getElementById('before-body');
const afterBody = document.getElementById('after-body');
const beforeStep = document.getElementById('before-step');
const afterStep = document.getElementById('after-step');
const caption = document.getElementById('caption');
const dots = document.getElementById('dots');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const restartBtn = document.getElementById('restart');

let index = 0;

MOMENTS.forEach((moment, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot';
  dot.type = 'button';
  dot.setAttribute('role', 'tab');
  dot.setAttribute('aria-label', 'Moment ' + (i + 1) + ': ' + moment.afterStep);
  dot.addEventListener('click', () => go(i));
  dots.appendChild(dot);
});

function render() {
  const moment = MOMENTS[index];

  beforeBody.innerHTML = moment.before;
  afterBody.innerHTML = moment.after;
  beforeStep.textContent = moment.beforeStep;
  afterStep.textContent = moment.afterStep;
  caption.textContent = moment.caption;

  if (typeof moment.mountBefore === 'function') moment.mountBefore(beforeBody);
  if (typeof moment.mountAfter === 'function') moment.mountAfter(afterBody);

  beforeBody.scrollTop = 0;
  afterBody.scrollTop = 0;

  Array.from(dots.children).forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
    dot.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === MOMENTS.length - 1;
}

function go(next) {
  index = Math.max(0, Math.min(MOMENTS.length - 1, next));
  render();
  const url = new URL(window.location.href);
  url.searchParams.set('step', String(index + 1));
  window.history.replaceState({}, '', url);
}

prevBtn.addEventListener('click', () => go(index - 1));
nextBtn.addEventListener('click', () => go(index + 1));
restartBtn.addEventListener('click', () => go(0));

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') go(index + 1);
  if (event.key === 'ArrowLeft') go(index - 1);
});

const requested = parseInt(new URLSearchParams(window.location.search).get('step') || '1', 10);
index = Number.isFinite(requested) ? Math.max(0, Math.min(MOMENTS.length - 1, requested - 1)) : 0;
render();
