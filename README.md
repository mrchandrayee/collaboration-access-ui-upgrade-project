# Collaboration Access UI Upgrade

A runnable front-end recreation of the uploaded video **COLLABORATION ACCESS UI UPGRADE — HTML | CSS | JS** (13.83 seconds).

## What the video shows

Two Team Access dialog designs side by side:

### Basic Collaboration Access
- Team Access heading and helper text
- Email input, permission selector and Add people button
- General access radio options: Team members / Private link
- People with access list with Alex Morgan, Sophie Lee and Daniel Kim
- Per-person permission controls and remove controls
- Workspace share link and Copy link button

### Premium Collaboration Access
- Purple gradient team icon and Add people button
- Custom-styled permission and access option controls
- Team members and Private link selectable cards
- People count, colored avatars, role controls and copy-link action
- Soft purple surfaces, rounded borders, gradients and shadows

## Readable code fragments transcribed from the video

HTML structure visible in the left source panel:
```html
<div class="comparison-item">
  <div class="premium-modal">
    <div class="premium-header"></div>
    <div class="premium-invite">
      <div class="premium-input">
        <i class="fa-regular fa-envelope"></i>
        <input type="text" placeholder="...">
      </div>
      <div class="custom-select premium-permission">
        <button type="button" class="custom-select-trigger"></button>
        <div class="custom-select-menu"></div>
      </div>
      <button class="premium-invite-btn">
        <i class="fa-solid fa-user-plus"></i>
        Add people
      </button>
    </div>
    <div class="premium-access"></div>
    <div class="premium-people"></div>
    <div class="premium-link"></div>
  </div>
</div>
```

Readable CSS fragments from the right source panel:
```css
.premium-invite {
  grid-template-columns: minmax(0, 1fr) 125px 124px;
}

.premium-input {
  background: #fafaff;
}

.premium-invite-btn {
  background: linear-gradient(135deg, #5d7cf5, #7656e9);
  color: #ffffff;
  border-radius: 11px;
}

.access-card {
  padding: 10px;
  background: #fafaff;
  border: 1px solid #e4e5f0;
  border-radius: 13px;
}

.premium-avatar {
  width: 35px;
  height: 35px;
}

.premium-copy {
  box-shadow: 0 7px 16px rgba(100, 87, 231, 0.2);
  font-size: 10px;
  font-weight: 600;
}
```

Readable JavaScript fragment from the bottom source panel:
```js
premiumAccessCards.forEach(card => card.addEventListener('click', () => {
  premiumAccessCards.forEach(item => item.classList.remove('active'));
  card.classList.add('active');
  card.querySelector('input').checked = true;
}));
```

The source preview is small. The snippets above preserve the legible structure and declarations; incomplete text has not been guessed as original source. The remaining app code is a working reconstruction.

## Implemented interactions
- Add a person by entering a valid email address.
- Choose Can edit / Can view permissions for new invitees.
- Prevent duplicate email entries.
- Remove people from either access list.
- Update the people count.
- Select Team members or Private link on both versions.
- Copy the sample share link using Clipboard API with fallback.
- Close/minimize and restore either preview card.
- Responsive two-column desktop and stacked mobile layout.

## Files
```text
collaboration-access-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Run
Open `index.html` directly, or run:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Scope / limitations
This is a browser-only UI demo. Adding and removing people changes only the page state; it does not send real invitations or persist data. The sample share URL is illustrative and does not grant real access. A production system needs authentication, backend authorization, invitation delivery, and persistent storage.
