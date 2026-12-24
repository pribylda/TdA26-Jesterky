/* i18n/faq.en.js – FAQ in English (same order as FAQ in views/faq.js) */
I18N.addFaq('en', {
  zaciname: {
    title: 'Getting started', items: [
      ['What is Think different Academy and what is this website for?',
        `<p>Think different Academy is a non-profit organisation focused on developing critical and creative thinking. This website is its learning portal: in one place you will find <strong>courses</strong>, <strong>study materials</strong>, <strong>quizzes</strong>, a <strong>news feed</strong> with updates from the lecturer and <strong>ratings and reviews</strong>.</p>
      <p>The goal is to learn in a modern, interactive way, without wading through long complex texts.</p>`],
      ['Do I have to register or log in to study?',
        `<p><strong>No.</strong> Courses, materials, quizzes and updates are open to everyone without logging in or creating an account. You never enter an e-mail address or a password.</p>
      <p>Logging in is only for <strong>lecturers</strong> who create and manage courses. If you want to create your own courses, you can <a href="/register" data-link>register as a lecturer</a>.</p>`],
      ['Does it cost anything to use?',
        `<p>No. There are no payments, subscriptions or ads on the website – the whole portal is freely available.</p>`],
      ['How do I get started with my first course?',
        `<ol>
        <li>Click <strong>Courses</strong> in the top bar (or on the home page choose <em>Explore courses</em>, or pick a subject or level directly).</li>
        <li>Choose a course that interests you. The preview, name, description, subject, rating and difficulty label will help you decide.</li>
        <li>On the course page you will immediately see a quick overview (lecturer name, subject, difficulty, language, closing date and status) and shortcut buttons to <strong>Study materials</strong>, <strong>Quizzes</strong>, <strong>Course news</strong> and <strong>Course reviews</strong>, along with the <strong>About the lecturer</strong> card.</li>
      </ol>
      <p>If you are not sure about your level, start with a course labelled <em>Beginner</em> or <em>Easy</em>.</p>`],
      ['On which devices does the website work?',
        `<p>The website adapts smoothly to phones, tablets and computers. On smaller screens the top bar folds into a <strong>menu button (☰)</strong>, course filters move above the list and reviews appear at the very bottom of the course page so it is easy to browse with one thumb.</p>
      <p>Any current browser (Chrome, Edge, Firefox or Safari) works out of the box without add-ons.</p>`],
      ['How do I switch the website language or dark and light mode?',
        `<p>On the right side of the top bar (inside <strong>menu ☰</strong> on a phone) you will find two switchers:</p>
      <ul>
        <li><strong>Language (CZ / EN / DE / SK / PL)</strong> – translates menus, buttons, filters, subjects, dates and the FAQ. Titles, descriptions, materials, quizzes, posts and reviews written by users stay in the course's original language.</li>
        <li><strong>Light / dark mode</strong> – the button with a moon or sun icon switches the colour theme of the whole site as well as the logo in the bar.</li>
      </ul>
      <p>Your browser remembers both choices for your next visit.</p>`],
    ]
  },
  kurzy: {
    title: 'Courses and search', items: [
      ['How do I find a specific course?',
        `<p>On the <a href="/courses" data-link>Courses</a> page you will find the <strong>Filters</strong> panel (on the left on desktop, above the list on a phone):</p>
      <ul>
        <li><strong>Open courses only</strong> and <strong>Favourites only</strong> – two quick toggles right at the top.</li>
        <li><strong>Search</strong> by course name.</li>
        <li><strong>Subject</strong> – Computer science, Mathematics, Physics, Chemistry, Biology, Design, Languages, History, Geography, Economics or Other.</li>
        <li><strong>Difficulty</strong> – from Beginner to Extreme.</li>
        <li><strong>Language</strong> of the course.</li>
        <li><strong>Teacher</strong> – shows only the courses of the selected lecturer.</li>
      </ul>
      <p>In each group you can tick <strong>several options at once</strong> (for example Computer science and Design). Options within a group add together and different groups combine. The number next to each option shows how many courses it contains.</p>
      <p>Above the list you see the number of courses found, <strong>sorting</strong> (Newest, Oldest, Best rated, Closing date) and the grid/list view switch. Active filters appear as <em>Active filters</em> tags and are also reflected in the page address so you can bookmark or share the link. Click a tag to remove one filter or press <strong>Clear all</strong> to reset them all.</p>`],
      ['What do the difficulty labels mean?',
        `<p>Each course has one of five difficulty levels marked with an icon and a name:</p>
      <ul>
        <li><strong>Beginner</strong> – no previous knowledge required.</li>
        <li><strong>Easy</strong> – suitable if you already know the basics of the topic.</li>
        <li><strong>Medium</strong> – assumes some practice and independent work.</li>
        <li><strong>Hard</strong> – more demanding material for advanced learners.</li>
        <li><strong>Extreme</strong> – the highest level for those looking for a real challenge.</li>
      </ul>
      <p>The difficulty is chosen by the lecturer when creating the course as a helpful guideline.</p>`],
      ['What does it mean that a course is “closed”?',
        `<p>Every course has a <strong>closing date</strong>. After it passes, the course is marked as closed and its preview image turns black and white.</p>
      <p>For a closed course the following applies:</p>
      <ul>
        <li>you can still <strong>browse</strong> the course, its description, materials list, quizzes, news and reviews,</li>
        <li>visitors <strong>cannot download files</strong>,</li>
        <li>visitors <strong>cannot take quizzes</strong> (“Quiz closed” is shown instead of the button),</li>
        <li>the course author can extend the course by changing the closing date.</li>
      </ul>
      <p>After <strong>30 days</strong> from closing, the course is automatically removed from the portal (including its files, quizzes, news and reviews).</p>`],
      ['Can I get back into a closed course?',
        `<p>Only the course author can reopen it by moving the <strong>closing date</strong> to a later date (as long as 30 days have not passed and it has not been removed yet). If you need something from a closed course, contact the lecturer – their name appears in the course overview and on the <em>About the lecturer</em> card.</p>`],
      ['What can I find on the home page?',
        `<p>The home page acts as a hub: at the top it offers search and a rotating <strong>Featured course</strong>, followed by course, subject and language totals, a short <em>How it works</em> guide, up to <strong>6 newest courses</strong> with quick subject filters, level and subject tiles, and a row of courses <em>Closing soon</em>. For the full catalogue with all filters, head to <a href="/courses" data-link>Courses</a>.</p>`],
      ['What if I cannot see the course I am looking for?',
        `<p>Check the <strong>Active filters</strong> row above the list – a filter may be turned on (subject, language, difficulty, teacher, “Open courses only” or “Favourites only”). Remove it by clicking the tag or choose <strong>Clear all</strong>. If the course is still missing, the lecturer may not have published it yet, may have removed it, or 30 days have passed since it closed.</p>`],
    ]
  },
  materialy: {
    title: 'Study materials', items: [
      ['What types of study materials will I find in courses?',
        `<p>Courses can contain two kinds of resources:</p>
      <ul>
        <li><strong>Files</strong> – download them straight from the course with the <em>Download</em> button.</li>
        <li><strong>Links</strong> to useful external pages – open them with the <em>Open</em> button. A small icon of the target website helps you tell where a link leads.</li>
      </ul>
      <p>Every material has a title and may include a short description.</p>`],
      ['Which files and what sizes can be uploaded to a course?',
        `<p>A lecturer can upload files in <strong>PDF, DOCX, TXT, PNG, JPG/JPEG, GIF, MP4 and MP3</strong> format. A single file may be up to <strong>30 MB</strong>.</p>
      <p>Other file types are rejected for safety reasons.</p>`],
      ['Why can I not download a file?',
        `<p>The most common reasons are:</p>
      <ul>
        <li><strong>The course is closed.</strong> After closing, visitors can no longer download files.</li>
        <li><strong>The lecturer removed the file</strong> or deleted the whole course.</li>
        <li><strong>A brief connection drop.</strong> For larger files (such as videos up to 30 MB) try downloading again.</li>
      </ul>`],
      ['Is it safe to open links from the materials?',
        `<p>Links are added by the course lecturer and lead to external websites outside the portal's control. Use ordinary caution: do not enter passwords or personal data on unfamiliar sites. If a link seems suspicious, let the lecturer know.</p>`],
      ['Who may add, edit and delete materials?',
        `<p>Only the <strong>course author</strong> after logging in. Other lecturers cannot modify someone else's course. Every change also appears immediately in the course news so students know about new materials.</p>`],
    ]
  },
  kvizy: {
    title: 'Quizzes', items: [
      ['How does a quiz work?',
        `<ol>
        <li>On the course page, click <strong>Start quiz</strong> next to the quiz you want.</li>
        <li>If you like, enter your <strong>Name</strong> – otherwise your attempt is saved anonymously. Then answer the questions: some ask for <em>one correct answer</em> (circles), others for <em>all correct answers</em> (checkboxes). The question type is always written below the question.</li>
        <li>Click <strong>Submit quiz</strong>.</li>
        <li>You immediately see your score and a comparison of your answers with the correct ones (marked by both colour and text). You can retake the quiz with <strong>Try again</strong>.</li>
      </ol>`],
      ['How are points counted?',
        `<p>Each question is worth <strong>1 point</strong>:</p>
      <ul>
        <li><strong>One correct answer:</strong> you get the point for picking the right option.</li>
        <li><strong>Multiple correct answers:</strong> you get the point only when you select <strong>exactly all correct options and no wrong ones</strong>.</li>
        <li><strong>Unanswered question:</strong> 0 points.</li>
      </ul>
      <p>Your total result is shown in both points and percentages.</p>`],
      ['Can I repeat a quiz?',
        `<p>Yes, as many times as you like. Attempts are unlimited and each submission is graded separately. Every quiz also shows how many times it has been completed in total (for example “Completed 12×”).</p>`],
      ['Are my results saved? Does the lecturer see them?',
        `<p>You can take a quiz without logging in at all. If you leave the optional <strong>Name</strong> field (max. 40 characters) empty, your attempt stays <strong>anonymous</strong>.</p>
      <p>Once logged in, the course author can open <strong>Results</strong> to view the number of attempts, average score, success rate per question and a list of submissions (time, score and the voluntarily entered name if any, otherwise a dash).</p>`],
      ['Why can I not start a quiz?',
        `<ul>
        <li><strong>The quiz has no questions yet</strong> – the button stays inactive until the lecturer adds them.</li>
        <li><strong>The course is closed</strong> – a “Quiz closed” label replaces the button.</li>
        <li><strong>The page did not load completely</strong> – try refreshing it.</li>
      </ul>`],
      ['What happens if I close the quiz page by mistake?',
        `<p>In-progress answers are not saved automatically. Closing or refreshing the page starts over, and an unsubmitted attempt is not counted anywhere.</p>`],
      ['How big a quiz can a lecturer create?',
        `<p>A single quiz can contain up to <strong>100 questions</strong>, each with <strong>2 to 10 options</strong>. A question can be up to 500 characters long and an option up to 200 characters.</p>`],
    ]
  },
  kanal: {
    title: 'Course news', items: [
      ['What is the course news feed?',
        `<p>It is a notice board right inside the course page. The lecturer posts <strong>announcements</strong> there (schedule updates, study tips) and <strong>events</strong> about course changes appear automatically so everything important stays in one place.</p>`],
      ['Which events appear in the news automatically?',
        `<ul>
        <li>creation of the course,</li>
        <li>changes to the name, description, subject, difficulty, course language, closing date or preview image,</li>
        <li>adding, editing or removing a study material,</li>
        <li>adding, editing or removing a quiz.</li>
      </ul>
      <p>Updates clearly show what changed (for example the previous and new closing date).</p>`],
      ['Do I have to refresh the page to see new messages?',
        `<p><strong>No.</strong> Updates appear automatically in real time – as soon as a lecturer posts something, it pops in and highlights briefly. A small status indicator above the list shows when the live connection is active.</p>`],
      ['What does the “edited” label on a post mean?',
        `<p>A lecturer can fix a post after publishing it. Such a post carries an <em>edited</em> label with the date and time of the latest change so you can tell it was updated.</p>`],
      ['Can I write in the course news as a student?',
        `<p>No, only the lecturer who leads the course can post updates. If you have a question or comment about the material, contact the lecturer directly.</p>`],
    ]
  },
  oblibene: {
    title: 'Favourite courses and reviews', items: [
      ['How do I add a course to my favourites?',
        `<p>Click the heart <strong>♡</strong>. You will find it in the top left corner of every course card and in the course header with the label “Add to favourites”. After clicking, the heart fills in (<strong>♥</strong>) and the course is saved. Click again to remove it.</p>
      <p>You can favourite closed courses too, with no login required.</p>`],
      ['Where do I find my favourite courses?',
        `<p>On the <a href="/courses" data-link>Courses</a> page tick <strong>Favourites only</strong> at the top of the filters panel. Only your marked courses appear, and you can combine this option with any other filters. Removing a heart in this view hides the course immediately.</p>`],
      ['Why can I not see my favourites on another device or browser?',
        `<p>Because students do not have accounts, favourites are stored <strong>directly in your browser</strong>:</p>
      <ul>
        <li>on another phone, computer or browser you start with an empty list,</li>
        <li>in a private window or after clearing browser data the list resets,</li>
        <li>nobody else – not even the lecturer – can see your favourites.</li>
      </ul>`],
      ['What happens if a lecturer deletes a favourite course?',
        `<p>The course disappears from the catalogue and stops showing in your favourites. You do not need to do anything.</p>`],
      ['How do I write a course review?',
        `<ol>
        <li>Open the course page and go to the <strong>Course reviews</strong> section (via the quick-jump button, by clicking the rating in the course header, or on a phone by scrolling to the bottom of the page).</li>
        <li>Pick a rating from <strong>1 to 5</strong> stars – this is the only required field.</li>
        <li>Optionally add your name (max. 40 characters, otherwise “Anonymous”) and review text (max. 1000 characters).</li>
        <li>Click <strong>Submit review</strong>. Your review is published right away and included in the average.</li>
      </ol>
      <p>No login is required and closed courses can be reviewed as well.</p>`],
      ['Who will see my review and how is the average rating calculated?',
        `<p>Reviews are <strong>public</strong> and visible to every visitor of the course. Do not include sensitive or personal details (phone, address, e-mail).</p>
      <p>The average rating is calculated from all stars to one decimal place. On each course card you see it as a ★ 4.5 badge with the review count, and inside the course page also as a breakdown by star level.</p>`],
      ['Can I rate a course more than once? Can I edit or delete my review?',
        `<p>After submitting, the form in your browser switches to a thank-you note to prevent accidental duplicate reviews.</p>
      <p>Because reviews are not tied to an account, <strong>you cannot edit or delete them yourself after sending</strong>. Only the course author can delete a review – if you made a typo or want it removed, reach out to them.</p>`],
      ['Why can I not submit a review?',
        `<ul>
        <li><strong>No stars selected</strong> – the rating is required.</li>
        <li><strong>Text is too long</strong> – the name can be up to 40 characters and the text up to 1000 characters.</li>
        <li><strong>Too many reviews at once</strong> – at most 5 reviews per minute can be sent from one connection. Just wait a moment.</li>
        <li><strong>The course was deleted meanwhile</strong> or the internet connection dropped.</li>
      </ul>`],
      ['Which reviews does the lecturer remove?',
        `<p>A lecturer may delete a review that is abusive, contains ads or personal data, or is unrelated to the course. Polite criticism is not a reason for removal – honest feedback helps improve courses.</p>`],
      ['Where can I quickly spot the best-rated courses?',
        `<p>In the <a href="/courses" data-link>Courses</a> catalogue simply choose <strong>Best rated</strong> from the sort menu above the list. You can also see the average rating and review count right on every course card and in the header of its detail page.</p>`],
    ]
  },
  lektori: {
    title: 'For lecturers', items: [
      ['How do I log in as a lecturer?',
        `<p>Click <a href="/login" data-link>Log in as a lecturer</a> in the top bar and enter your <strong>login name</strong> and <strong>password</strong>. After logging in, <strong>Dashboard</strong>, a <strong>Log out</strong> button and your round <strong>profile picture</strong> (or initials) leading to your profile appear on the right.</p>
      <p>If you do not have an account yet, you can easily create one on the <a href="/register" data-link>Registration</a> page.</p>`],
      ['How do I edit my profile?',
        `<p>Click your <strong>profile picture</strong> (or initials) on the right of the top bar. The <a href="/profile" data-link>My profile</a> page opens, where clicking <strong>Edit profile</strong> lets you update:</p>
      <ul>
        <li>your public <strong>Name</strong> (max. 80 characters),</li>
        <li><strong>About me</strong> – a short introduction (max. 1000 characters),</li>
        <li>your <strong>profile picture</strong> (an image up to 5 MB), or remove it.</li>
      </ul>
      <p>Your name appears with your courses and on the <em>About the lecturer</em> card (until filled in, your login name is used). Your <strong>login name</strong> itself does not change.</p>`],
      ['How do I register as a lecturer?',
        `<ol>
        <li>On the <a href="/login" data-link>Login</a> page click <strong>Register</strong> (or go straight to <a href="/register" data-link>Registration</a>).</li>
        <li>Choose a <strong>login name</strong> and <strong>password</strong> (type the password twice to confirm).</li>
        <li>Click <strong>Sign up</strong>. You are signed in immediately and taken to your Dashboard to create your first course.</li>
      </ol>
      <p>No e-mail or extra details are needed. Registration is only for lecturers – students do not need an account.</p>`],
      ['What must the login name and password be like?',
        `<ul>
        <li><strong>Login name:</strong> 3 to 30 characters – letters without diacritics (a–z), digits, dot, underscore and hyphen. Case does not matter (“Anna” and “anna” count as the same login name). You can change your public display name anytime in your profile.</li>
        <li><strong>Password:</strong> 8 to 128 characters and it must not match the login name. We recommend a longer, unique password (12 or more characters). The strength bar below the field is a helpful guide.</li>
      </ul>`],
      ['Why can I not register?',
        `<ul>
        <li><strong>“This login name is already taken”</strong> – pick another one.</li>
        <li><strong>Passwords do not match</strong> or the password is shorter than 8 characters.</li>
        <li><strong>The login name contains a disallowed character</strong>, such as an accent mark, comma or space.</li>
        <li><strong>Too many attempts</strong> – at most 10 registration attempts per hour are allowed from one connection. Wait a little while.</li>
        <li><strong>Registration is temporarily disabled</strong> – contact the portal administrator.</li>
      </ul>`],
      ['Can anyone register? What can I do as a new lecturer?',
        `<p>Yes, unless the portal administrator has turned registration off. As a lecturer you can create <strong>your own courses</strong>, upload materials, build quizzes, post updates and manage reviews. You cannot modify courses created by other lecturers.</p>`],
      ['How do I create a new course?',
        `<ol>
        <li>Log in, open the <strong>Dashboard</strong> and click <strong>+ Add course</strong>.</li>
        <li>Fill in the required fields: <strong>name</strong> (max. 120 characters), <strong>description</strong> (max. 1000 characters), <strong>subject</strong> (from Computer science, Mathematics, Physics, Chemistry, Biology, Design, Languages, History, Geography, Economics or Other), <strong>difficulty</strong>, <strong>course language</strong> (CZ, EN, DE, SK or PL) and <strong>closing date</strong> (the course is automatically removed 30 days after it).</li>
        <li>Optionally add a <strong>preview image</strong> (your own file up to 5 MB or an image link). Without one, the default Think different Academy design is used.</li>
        <li>Save. The course appears in the catalogue right away with an initial entry in its news feed.</li>
      </ol>
      <p>Visitors see your profile name on the course (falling back to your login name if not set yet).</p>`],
      ['How do I edit a course and manage its materials, quizzes or news?',
        `<p>In the <strong>Dashboard</strong>, click <strong>Edit</strong> next to your course. A clear window opens with four tabs:</p>
      <ul>
        <li><strong>Course details</strong> – edit the name, description, subject, difficulty, language, closing date and preview image,</li>
        <li><strong>Materials</strong> – add files and links, edit or delete them,</li>
        <li><strong>Quizzes</strong> – create and edit quizzes and open <strong>Results</strong> (question success rates and individual submissions),</li>
        <li><strong>News feed</strong> – write, edit and delete announcements for students.</li>
      </ul>
      <p>Each tab has a <strong>Save changes</strong> button at the bottom that saves your work and closes the window.</p>`],
      ['Can I edit or delete other lecturers\' courses?',
        `<p>No. Every lecturer manages <strong>only their own courses</strong>, including materials, quizzes, news and reviews. You can browse other lecturers' courses just like any visitor.</p>`],
      ['What happens to materials and quizzes when I delete a course?',
        `<p>Everything belonging to the course is deleted: <strong>materials, quizzes including results, news and reviews</strong>. This cannot be undone. If you only want to finish a course, consider setting an earlier closing date instead.</p>`],
      ['How do I create a quiz?',
        `<p>Inside the course editing window, open the <strong>Quizzes</strong> tab and click <strong>+ New quiz</strong>. Enter a title (max. 120 characters), add questions, choose whether each question has one or multiple correct answers, add at least two options, mark the correct ones and save.</p>`],
      ['How long do I stay logged in?',
        `<p>Your session lasts <strong>8 hours</strong>, after which you can simply sign in again. For security, at most <strong>10 login attempts per minute</strong> are allowed from one connection – if you hit the limit, wait a moment.</p>`],
      ['I forgot my password. What should I do?',
        `<p>Self-service password reset is not available yet. Please contact the portal administrator to help restore your account.</p>`],
    ]
  },
  technika: {
    title: 'Privacy and security', items: [
      ['Does the website store my data or preferences?',
        `<p>If you study as a visitor, you do not need an account or login. Your browser only remembers convenience settings locally: chosen language, light or dark mode, grid/list layout, favourite courses and which courses you have already reviewed.</p>
      <p>Only after a <strong>lecturer logs in</strong> does the browser remember the login temporarily (for 8 hours) so you stay signed in while moving between pages.</p>`],
      ['What personal data does the portal keep about me?',
        `<p><strong>Students:</strong> you do not have to enter any personal details. Quizzes and reviews stay anonymous unless you fill in an optional name (max. 40 characters); if you do, it is shown only with that submission or review. Favourites and display preferences stay solely in your browser.</p>
      <p><strong>Lecturers:</strong> login name, registration date, protected password and optional profile details you add yourself (name, “about me” text, optional picture). No e-mail or phone number is requested.</p>`],
      ['Is the portal safe to use?',
        `<p>Yes. Lecturer passwords are never stored in readable form, posts and reviews are protected against harmful content, and only the signed-in author can edit or delete their course.</p>
      <p>Even so, we recommend not sharing private contact details in reviews or posts and staying cautious with external links outside the portal.</p>`],
      ['Why did some changes disappear or a course vanish?',
        `<p>There are two common reasons: a closed course is automatically removed <strong>30 days</strong> after its closing date, or the portal underwent maintenance/restart, which can restore the default sample courses. If unsure, try refreshing the page or check with the lecturer.</p>`],
      ['I found a bug or have an idea for improvement. Whom should I tell?',
        `<p>We appreciate every piece of feedback. Write to team <strong>Jesterky</strong> or the lecturer of the relevant course. When reporting a bug, please mention which page it occurred on and what you were doing so we can fix it quickly.</p>`],
    ]
  },
});
