/* i18n/faq.en.js – FAQ in English (same order as FAQ in views/faq.js) */
I18N.addFaq('en', {
  zaciname: {
    title: 'Getting started', items: [
      ['What is Think different Academy and what is this website for?',
        `<p>Think different Academy is a non-profit organisation focused on developing critical and creative thinking. This website is its learning portal: in one place you will find <strong>courses</strong>, <strong>study materials</strong>, <strong>quizzes</strong>, a <strong>news feed</strong> with the latest messages from the lecturer and <strong>ratings and reviews</strong>.</p>
      <p>The goal is to learn in a modern, interactive way, without wading through long specialist texts.</p>`],
      ['Do I have to register or log in to study?',
        `<p><strong>No.</strong> Courses, materials, quizzes and the news feed are open to everyone without logging in and without creating an account. You never enter an e-mail address or a password.</p>
      <p>Logging in is only for <strong>lecturers</strong> who create and manage courses. If you want to create courses, you can <a href="/register" data-link>register as a lecturer</a>.</p>`],
      ['Does it cost anything to use?',
        `<p>The application contains no payments, subscriptions or ads. Think different Academy is a non-profit organisation and the portal is meant to be freely available.</p>`],
      ['How do I get started with my first course?',
        `<ol>
        <li>Click <strong>Courses</strong> in the top bar (or <em>Explore courses</em> or any subject or level tile on the home page).</li>
        <li>Choose a course that interests you. The preview, name, description, subject, rating and difficulty label will help you.</li>
        <li>On the course page you will find an overview of key details (lecturer name, subject, difficulty, language, closing date and status), quick-jump buttons, as well as the <strong>Study materials</strong>, <strong>Quizzes</strong>, the <strong>About the lecturer</strong> card, <strong>Course news</strong> and <strong>Course reviews</strong>.</li>
      </ol>
      <p>If you are not sure about your level, start with a course labelled <em>Beginner</em> or <em>Easy</em>.</p>`],
      ['On which devices and in which browsers does the website work?',
        `<p>The website is responsive and has been tested in Chrome on a phone (375 px wide), a tablet (768 px) and a computer (1366 px). On narrow screens (up to 768 px) the navigation turns into a <strong>menu button (☰)</strong> that unfolds the links under the bar, the filters on the Courses page appear above the list and in course details the reviews move to the bottom of the page, so you do not need to scroll sideways.</p>
      <p>It uses modern JavaScript without add-ons, so we recommend a current version of Chrome, Edge, Firefox or Safari.</p>`],
      ['How do I switch the website language or dark and light mode?',
        `<p>On the right side of the top bar (on a phone inside the expandable <strong>menu ☰</strong>) you will find two switchers:</p>
      <ul>
        <li><strong>Language (CZ / EN / DE / SK / PL)</strong> – translates the whole interface, filters, subject names, date formats and the FAQ. Titles, descriptions, materials, quizzes, posts and reviews entered by users remain in the course's original language.</li>
        <li><strong>Light / dark mode</strong> – a button with a moon or sun icon switches the colour theme of the whole site as well as the logo in the bar.</li>
      </ul>
      <p>Both preferences are saved in your browser (localStorage), so they are kept on your next visit.</p>`],
    ]
  },
  kurzy: {
    title: 'Courses and search', items: [
      ['How do I find a specific course?',
        `<p>On the <a href="/courses" data-link>Courses</a> page there is a <strong>Filters</strong> panel on the left (above the list on a phone):</p>
      <ul>
        <li><strong>Open courses only</strong> and <strong>Favourites only</strong> – two quick checkboxes right at the top.</li>
        <li><strong>Search</strong> by course name.</li>
        <li><strong>Subject</strong> – Computer science, Mathematics, Physics, Chemistry, Biology, Design, Languages, History, Geography, Economics or Other. The list is fixed, so it is the same in every language of the website.</li>
        <li><strong>Difficulty</strong> – from Beginner to Extreme.</li>
        <li><strong>Language</strong> of the course.</li>
        <li><strong>Teacher</strong> – shows only the courses of the selected lecturer.</li>
      </ul>
      <p>In each group you can tick <strong>several options at once</strong> (for example Computer science and Design). Options from the same group are added together (“or”), different groups are combined (“and at the same time”). The number next to an option tells you how many courses it contains.</p>
      <p>Above the list you will find the number of courses found, the <strong>sorting</strong> (Newest, Oldest, Best rated, Closing date) and the grid/list switch. Active filters are shown as <em>Active filters</em> tags and are also written into the page URL so you can bookmark or share the link. Each filter can be removed with one click and <strong>Clear all</strong> removes them all. The results update immediately.</p>`],
      ['What do the difficulty labels mean?',
        `<p>Each course can have one of five difficulty levels, shown with an icon and a name:</p>
      <ul>
        <li><strong>Beginner</strong> – no previous knowledge required.</li>
        <li><strong>Easy</strong> – suitable for those who have already met the basics of the topic.</li>
        <li><strong>Medium</strong> – assumes some practice and independent work.</li>
        <li><strong>Hard</strong> – more demanding material for advanced learners.</li>
        <li><strong>Extreme</strong> – the highest level, for those looking for a real challenge.</li>
      </ul>
      <p>The difficulty is set by the lecturer when creating the course, so it is their estimate, not a fixed standard.</p>`],
      ['What does it mean that a course is “closed”?',
        `<p>Every course has a <strong>closing date</strong>. After it passes, the course is marked as closed and its preview image is shown in black and white.</p>
      <p>For a closed course the following applies:</p>
      <ul>
        <li>you can still <strong>browse</strong> the course, its description, the list of materials, the quizzes, the news feed and reviews,</li>
        <li>ordinary visitors <strong>cannot download files</strong>,</li>
        <li>ordinary visitors <strong>cannot take quizzes</strong> (the quiz shows “Quiz closed” instead of a button),</li>
        <li>the course author keeps access and can extend the course by changing the date.</li>
      </ul>
      <p>After <strong>30 days</strong> from the closing date, a closed course is automatically deleted from the database (including uploaded files, quizzes, news and reviews).</p>`],
      ['Can I get back into a closed course?',
        `<p>Only the course author can reopen a course, by changing the <strong>closing date</strong> to a later one (provided 30 days have not passed and the course has not been deleted yet). If you need materials from a closed course, ask the lecturer whose name is shown in the course details and in the <em>About the lecturer</em> card.</p>`],
      ['Why do I see only a few courses on the home page?',
        `<p>The home page serves as an overview: it offers search, a rotating <strong>Featured course</strong>, portal statistics, a <em>How it works</em> guide, up to <strong>6 newest courses</strong> with quick subject filtering, level and subject tiles, and a horizontal <em>Closing soon</em> rail. You will find the complete offer with all filters in the <a href="/courses" data-link>Courses</a> section.</p>`],
      ['What if I cannot see the course I am looking for?',
        `<p>Look at the <strong>Active filters</strong> row above the list – one of the filters may be switched on (subject, language, difficulty, teacher, “Open courses only” or “Favourites only”). Remove it by clicking its tag or use <strong>Clear all</strong> at the top of the filter panel. If the course is still missing, the lecturer may not have published it yet, deleted it, or 30 days have passed since it closed.</p>`],
    ]
  },
  materialy: {
    title: 'Study materials', items: [
      ['What types of study materials will I find in courses?',
        `<p>Materials can be of two kinds:</p>
      <ul>
        <li><strong>Files</strong> – to download straight from the course.</li>
        <li><strong>Links</strong> to external websites; a link shows the icon (favicon) of the target site so you can tell where it leads.</li>
      </ul>
      <p>Every material has a name and may have a short description explaining what it is for.</p>`],
      ['Which file formats and how large files can be uploaded?',
        `<p>A lecturer can attach files of these types to a material: <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 and MP3</strong>. A single file may be at most <strong>30 MB</strong>.</p>
      <p>The server rejects other extensions. The file type is determined by the server itself from the extension, not by the browser, so it cannot be bypassed.</p>`],
      ['Why can I not download a file?',
        `<p>The most common reasons:</p>
      <ul>
        <li><strong>The course is closed.</strong> In closed courses only the author may download files.</li>
        <li><strong>The file was removed by the lecturer</strong> or the whole course was deleted.</li>
        <li><strong>A connection problem.</strong> For larger files (videos up to 30 MB) try the download again.</li>
      </ul>`],
      ['Is it safe to open links from the materials?',
        `<p>Links are added by the course lecturer and lead to external websites, whose content the portal is not responsible for. We recommend ordinary caution: do not enter passwords or personal data on unfamiliar pages. If a link looks suspicious to you, tell the lecturer.</p>`],
      ['Who may add, edit and delete materials?',
        `<p>Only the <strong>course author</strong> after logging in. Another lecturer cannot change the materials of someone else's course. Every such change also appears automatically in the course news feed, so students know that something new has been added.</p>`],
    ]
  },
  kvizy: {
    title: 'Quizzes', items: [
      ['How does a quiz work?',
        `<ol>
        <li>On the course page, click <strong>Start quiz</strong> next to the quiz you want.</li>
        <li>Optionally enter your <strong>Name</strong> (otherwise the attempt is saved anonymously) and answer the questions. In some you choose <em>one correct answer</em> (round buttons), in others <em>all correct answers</em> (checkboxes). The question type is always shown under its text.</li>
        <li>Click <strong>Submit quiz</strong>.</li>
        <li>Your score appears immediately, and for each question your answer and the correct answer. Correct answers are marked not only by colour but also by text; you can start the quiz again using <strong>Try again</strong>.</li>
      </ol>`],
      ['How are points counted?',
        `<p>Each question is worth <strong>1 point</strong>.</p>
      <ul>
        <li><strong>A question with one correct answer:</strong> you get the point if you select the correct option.</li>
        <li><strong>A question with several correct answers:</strong> you get the point only if you select <strong>exactly all the correct options and no wrong one</strong>. A partially correct answer does not count.</li>
        <li><strong>An unanswered question</strong> means 0 points.</li>
      </ul>
      <p>You see the total score both as points and as a percentage.</p>`],
      ['Can I repeat a quiz?',
        `<p>Yes. The number of attempts is not limited and each submission is evaluated separately. For every quiz you can see how many times it has been completed (for example “Completed 12×”). Repeating is a great way to practise the material.</p>`],
      ['Are my results saved? Does the lecturer see them?',
        `<p>You do not have to log in to submit a quiz and no user ID, IP address or cookie is stored. When starting, you can optionally enter a <strong>Name</strong> (max. 40 characters) – if you leave it blank, the result is saved <strong>anonymously</strong>.</p>
      <p>In the <strong>Results</strong> overview, the logged-in course author sees the number of attempts, average success rate, question-by-question success rate and a list of submissions (time, score and the entered name if provided, otherwise a dash).</p>`],
      ['Why can I not start a quiz?',
        `<ul>
        <li><strong>The quiz has no questions yet</strong> – the button is inactive and the lecturer still has to add them.</li>
        <li><strong>The course is closed</strong> – in closed courses a “Quiz closed” label is shown instead of the button.</li>
        <li><strong>The page did not load completely</strong> – try refreshing it.</li>
      </ul>`],
      ['What happens if I close the quiz page by mistake?',
        `<p>Answers in progress are not saved until you submit the quiz. After closing or refreshing the page you start again. A quiz that was not submitted is not counted in the statistics, so it costs you nothing.</p>`],
      ['How big a quiz can a lecturer create?',
        `<p>A quiz can have up to <strong>100 questions</strong>, each with <strong>2 to 10 options</strong>. A question text may have at most 500 characters and one option at most 200 characters. The question type is either one correct answer or several correct answers.</p>`],
    ]
  },
  kanal: {
    title: 'News feed', items: [
      ['What is the course news feed?',
        `<p>It is a notice board directly on the course page. The lecturer publishes <strong>their own posts</strong> there (announcements, date changes, tips) and the system automatically records <strong>events</strong> concerning the course. This way you always know what is new.</p>`],
      ['Which events are recorded in the feed automatically?',
        `<ul>
        <li>creation of the course,</li>
        <li>a change of the name, description, subject, difficulty, course language, closing date or preview image,</li>
        <li>adding, editing and removing a study material,</li>
        <li>adding, editing and removing a quiz.</li>
      </ul>
      <p>For changes it shows what changed, for example the old and the new closing date.</p>`],
      ['Do I have to refresh the page to see new posts?',
        `<p><strong>No.</strong> The feed updates in real time using Server-Sent Events (SSE). A new post appears by itself and is briefly highlighted. You only need to keep the course page open.</p>
      <p>The connection closes as soon as you leave the page and opens again when you come back.</p>`],
      ['What does the “edited” label on a post mean?',
        `<p>A lecturer can correct their post afterwards. An edited post is marked with an <em>edited</em> label showing the date and time of the last change, so you can tell the text is not the original.</p>`],
      ['Can I write to the feed as a student?',
        `<p>No, posts are published only by the lecturer who is the author of the course. Students read the news feed. If you have a question about the subject matter, contact the lecturer directly.</p>`],
    ]
  },
  oblibene: {
    title: 'Favourite courses and reviews', items: [
      ['How do I add a course to my favourites?',
        `<p>Click the heart <strong>♡</strong>. You will find it in the top left corner of each course preview (on the home page and in the catalogue) and also on the course page below the title, where it has the label “Add to favourites”. After you click, the heart fills in (<strong>♥</strong>) and the course is saved. Click again to remove it from your favourites.</p>
      <p>You can add a closed course to your favourites too, and you do not have to log in.</p>`],
      ['Where do I find my favourite courses?',
        `<p>On the <a href="/courses" data-link>Courses</a> page tick <strong>Favourites only</strong> right at the top of the filter panel. Only the courses you have marked are shown. The option can be combined with other filters, for example you can search only among favourite courses with Easy difficulty. Click again to return to all courses.</p>
      <p>When you remove a course from favourites in this mode, it disappears from the list immediately.</p>`],
      ['Why are my favourites not shown on another device or in another browser?',
        `<p>The portal has no user accounts, so favourite courses are stored <strong>directly in your browser</strong> (in localStorage) and are not sent to the server. The consequences:</p>
      <ul>
        <li>on another device or in another browser you start with an empty list,</li>
        <li>after clearing browser data or in a private window the favourites disappear,</li>
        <li>nobody else can see your favourites, and neither can the lecturer.</li>
      </ul>
      <p>If storage in the browser is disabled, favourites are kept only until the page is closed.</p>`],
      ['What happens if a lecturer deletes a favourite course?',
        `<p>The course disappears from the catalogue, and therefore does not appear in the list of favourites. Its identifier stays unused in the browser, but it does no harm.</p>`],
      ['How do I write a course review?',
        `<ol>
        <li>Open the course page and go to the <strong>Course reviews</strong> section (using the quick-jump button, by clicking the rating in the course header, or on a phone by scrolling to the bottom of the page).</li>
        <li>Select the number of stars from <strong>1 to 5</strong>. The rating is the only required field.</li>
        <li>Optionally enter a name (otherwise “Anonymous” is shown, at most 40 characters) and your experience (at most 1000 characters).</li>
        <li>Click <strong>Submit review</strong>. The review appears in the list immediately and is reflected in the average rating.</li>
      </ol>
      <p>You do not need to log in to write a review. You can also review a closed course, for example after finishing it.</p>`],
      ['Who will see my review and how is the average rating calculated?',
        `<p>A review is <strong>public</strong>, every visitor of the course can see it. So write only what you want to publish and do not include personal data (phone, address, e-mail).</p>
      <p>The average is the ordinary arithmetic mean of all stars rounded to one decimal place. On the course card you see it as a ★ 4.5 badge with the number of reviews in brackets, and on the course page also as a breakdown by number of stars.</p>`],
      ['Can I rate a course more than once? Can I edit or delete my review?',
        `<p>After a review is sent, the form in that browser is replaced by a thank-you message so that one person does not rate repeatedly. This is only a barrier in the browser, not a strict rule.</p>
      <p>Because reviews are anonymous, <strong>they cannot be edited or deleted by yourself after sending</strong>. Only the lecturer who is the author of the course can delete them. If you made a typo or want to withdraw a review, ask the lecturer.</p>`],
      ['Why can I not submit a review?',
        `<ul>
        <li><strong>You did not select stars</strong> – the rating is required.</li>
        <li><strong>The text is too long</strong> – the name may have at most 40 characters, the text at most 1000.</li>
        <li><strong>Too many reviews at once</strong> – to protect against spam, at most 5 reviews per minute can be sent from one address. Wait a moment.</li>
        <li><strong>The lecturer deleted the course meanwhile</strong> or the connection dropped.</li>
      </ul>`],
      ['Which reviews does the lecturer remove?',
        `<p>A lecturer can delete a review from their course if it is abusive, contains advertising or personal data, or is clearly unrelated to the course. Criticism of the course is not a reason for deletion. Honest negative feedback helps improve the course.</p>`],
      ['Can I review or favourite a course through the API?',
        `<p>Yes. Reviews have a public REST interface <code>/api/courses/:uuid/reviews</code> (reading and adding) and deletion <code>DELETE /api/courses/:uuid/reviews/:reviewUuid</code> for the course author. Favourites are stored only in the browser, so there is no API for them. More in <code>README.md</code>.</p>`],
    ]
  },
  lektori: {
    title: 'For lecturers', items: [
      ['How do I log in as a lecturer?',
        `<p>Click <a href="/login" data-link>Log in as a lecturer</a> in the top bar and enter the login name and password of a lecturer account. After logging in, a <strong>Dashboard</strong> link, a <strong>Log out</strong> button and, at the far right, a round <strong>profile picture</strong> leading to your profile appear in the bar.</p>
      <p>No account? <a href="/register" data-link>Register</a>. The default lecturer account of the test installation can be found in the project's <code>README.md</code> file.</p>`],
      ['How do I edit my profile?',
        `<p>Click your round <strong>profile picture</strong> on the right of the bar (if you have none, letters are shown instead). The <a href="/profile" data-link>My profile</a> page opens and with the <strong>Edit profile</strong> button you can change:</p>
      <ul>
        <li>your <strong>name</strong> (at most 80 characters),</li>
        <li>a short <strong>“about me”</strong> text (at most 1000 characters),</li>
        <li>your <strong>profile picture</strong> (PNG, JPG, GIF or WebP, at most 5 MB); the picture can also be removed.</li>
      </ul>
      <p>The picture, name and introduction are shown publicly in the <em>About the lecturer</em> box, and your name is also shown in the details of your courses (if left blank, your login name is used). Your login name does not change.</p>`],
      ['How do I register as a lecturer?',
        `<ol>
        <li>On the <a href="/login" data-link>Login</a> page click <strong>Register</strong> (or open the <a href="/register" data-link>Registration</a> page directly).</li>
        <li>Choose a <strong>login name</strong> and a <strong>password</strong> and enter the password a second time as a check.</li>
        <li>Click <strong>Sign up</strong>. You are logged in straight away and your Dashboard opens, where you can create your first course.</li>
      </ol>
      <p>You need no e-mail or other details. Students do not have to register; registration is only for lecturers.</p>`],
      ['What must the login name and password be like?',
        `<ul>
        <li><strong>Login name:</strong> 3 to 30 characters; letters without diacritics (a–z), digits, dot, underscore and hyphen are allowed. It is used to log in; you can edit your public name in your profile. Upper and lower case are not distinguished when checking whether a name is taken, so “Anna” and “anna” are the same name for the portal.</li>
        <li><strong>Password:</strong> 8 to 128 characters and it must not be the same as the login name. We recommend a longer password (12 or more characters), ideally a unique one you do not use elsewhere. The strength indicator under the field is only indicative.</li>
      </ul>`],
      ['Why can I not register?',
        `<ul>
        <li><strong>“This login name is already taken”</strong> – choose another one.</li>
        <li><strong>The passwords do not match</strong> or the password is shorter than 8 characters.</li>
        <li><strong>The name contains a forbidden character</strong>, for example an accent mark, a comma or a space.</li>
        <li><strong>Too many attempts</strong> – for security reasons 10 registration attempts per hour are allowed from one address.</li>
        <li><strong>Registration is switched off</strong> – the portal administrator can disable it. Then contact them.</li>
      </ul>`],
      ['Can anyone register? What can I do as a new lecturer?',
        `<p>Yes, registration is open to anyone who wants to create courses, unless the portal administrator has switched it off. A new lecturer can create <strong>their own courses</strong> and manage their materials, quizzes, posts and reviews. They cannot interfere with other people's courses.</p>`],
      ['How do I create a new course?',
        `<ol>
        <li>Log in, open the <strong>Dashboard</strong> and click <strong>+ Add course</strong>.</li>
        <li>Fill in all required fields: <strong>name</strong> (max. 120 characters), <strong>description</strong> (max. 1000 characters), <strong>subject</strong> (chosen from a fixed list: Computer science, Mathematics, Physics, Chemistry, Biology, Design, Languages, History, Geography, Economics or Other), <strong>difficulty</strong>, <strong>course language</strong> (CZ, EN, DE, SK or PL) and <strong>closing date</strong> (the course is automatically deleted 30 days after it).</li>
        <li>Optionally upload a <strong>preview image</strong> (PNG, JPG/JPEG, GIF, WEBP or SVG up to 5 MB) or paste an image URL. If you choose none, the default design with the Think different Academy logo is used.</li>
        <li>Save. The course appears in the catalogue and the first event appears in its news feed.</li>
      </ol>
      <p>Your account is linked as the author and your profile name is displayed to visitors (falling back to your login name if unset).</p>`],
      ['How do I edit a course and manage its materials, quizzes or news?',
        `<p>In the <strong>Dashboard</strong>, click <strong>Edit</strong> next to your course. A management modal opens with four tabs:</p>
      <ul>
        <li><strong>Course details</strong> – edit the name, description, subject, difficulty, language, closing date and preview image,</li>
        <li><strong>Materials</strong> – upload files or add links, edit and delete them,</li>
        <li><strong>Quizzes</strong> – create and edit quizzes and inspect attempts via <strong>Results</strong> (question success rates and individual submissions),</li>
        <li><strong>News feed</strong> – write, edit and delete posts for students.</li>
      </ul>
      <p>Every tab has a <strong>Save changes</strong> button at the bottom that closes the editing window when you are done.</p>`],
      ['Can I edit or delete other lecturers\' courses?',
        `<p>No. Each lecturer manages <strong>only their own courses</strong>, including their materials, quizzes and posts. Someone else's course can be browsed like by any visitor.</p>`],
      ['What happens to materials and quizzes when I delete a course?',
        `<p>Deleting a course removes everything that belongs to it: <strong>materials, quizzes including results, and posts in the feed</strong>. This action cannot be undone, so use it carefully. If you only want to end a course, set the closing date instead.</p>`],
      ['How do I create a quiz?',
        `<p>Open your course in the management area, go to the quizzes section and add a new quiz with a title (max. 120 characters). For each question choose the type (one correct answer or several correct ones), write the text, enter at least two options and mark the correct ones. For a question with one correct answer exactly one option must be correct.</p>`],
      ['How long do I stay logged in?',
        `<p>Your login is valid for <strong>8 hours</strong>, after which you have to log in again. To increase security, the number of login attempts is limited to <strong>10 per minute</strong> from one address. If you exceed the limit, wait a moment.</p>`],
      ['I forgot my password. What should I do?',
        `<p>Password recovery in the application is not available yet. Contact the portal administrator who set the password of the lecturer account.</p>`],
    ]
  },
  technika: {
    title: 'Privacy, security and technology', items: [
      ['Does the website use cookies?',
        `<p>Only a single technical cookie <code>sid</code>, and only <strong>after a lecturer logs in</strong>. It is used to keep you logged in, it is marked <em>HttpOnly</em> (scripts on the page cannot read it) and expires after 8 hours. Ordinary visitors receive no cookies and are not tracked.</p>
      <p>For interface settings (language, light/dark mode, catalogue view, favourite courses and the list of courses already reviewed), the browser uses only local <code>localStorage</code>, which is not sent to the server.</p>`],
      ['What personal data does the portal store about me?',
        `<p><strong>Students:</strong> you do not need an account. Quizzes and reviews are anonymous unless you enter an optional name (max. 40 characters); if provided, it is stored only with that submission or review. Favourite courses, language and colour theme remain only in your browser.</p>
      <p><strong>Lecturers:</strong> login name, registration date, password stored as a hash and optional profile details (name, “about me” text and profile picture if uploaded). No e-mail or other contact is collected.</p>`],
      ['How are data and passwords protected?',
        `<ul>
        <li>Lecturers' passwords are not stored in readable form but as a hash (scrypt algorithm).</li>
        <li>All text from the database is escaped on the page, which prevents injection of malicious code (XSS).</li>
        <li>Database queries are parameterised, which prevents SQL injection.</li>
        <li>The pages have a strict CSP policy (no inline scripts) and data changes are accepted only from the portal's own page.</li>
      </ul>`],
      ['Why did the data change after a server restart?',
        `<p>The application runs on a SQLite database stored <strong>in memory</strong>. It is therefore created anew every time the server starts and filled with sample courses. This is intentional: nothing needs to be installed or migrated and deployment takes only a few seconds. Whatever you add to the application while it is running disappears after a restart (and while running, closed courses are also deleted automatically 30 days after closing).</p>`],
      ['Does the application have a public API?',
        `<p>Yes. Courses, materials, quizzes and the feed are available through a REST API (JSON) at the address <code>/api</code>. According to the assignment the API is public. Writing through it is possible without logging in unless the administrator switches on the option <code>API_WRITE_AUTH=1</code>. Details can be found in the documentation in the <code>README.md</code> file.</p>`],
      ['What are the minimum requirements to run the application?',
        `<p><strong>Node.js 22.5 or newer</strong> is enough. Neither Docker nor an external database is needed. To run it:</p>
      <pre><code>npm install
npm start</code></pre>
      <p>The application then runs at <code>http://localhost:3000</code> (change the port with the <code>PORT</code> variable).</p>`],
      ['I found a bug or have an idea for improvement. Whom should I tell?',
        `<p>Bugs and ideas help us improve the application. Write to the authors of the project, the team <strong>Jesterky</strong>, or to the lecturer who gave you access to the portal. For a bug, say on which page it happened, what you were doing and in which browser.</p>`],
    ]
  },
});
