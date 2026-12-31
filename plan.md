# BlogCraft – Project Plan

## 1. Project Brief

BlogCraft is a blog editor website built using React, Vite and Tailwind CSS. It allows users to create, write, edit, manage and view blog posts.

The project is designed with a simple and user-friendly interface based on the low-fidelity wireframes created in Figma.

There is no backend. JSON data and localStorage are used to store blog posts and user information.

## 2. Pages and Routes

| Page | Route | Purpose |
|---|---|---|
| Login | /login | User login |
| Home Dashboard | / | Display dashboard and recent posts |
| My Posts | /my-posts | View created blog posts |
| Create Post | /create-post | Write a new blog |
| Edit Post | /edit-post/:id | Edit an existing blog |
| Post Detail | /post/:id | View complete blog content |
| Profile | /profile | View user information |
| 404 Not Found | * | Handle invalid URLs |

## 3. Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- React Router
- Context API
- localStorage
- JSON data

## 4. Folder Structure

src/
- components/
  - Navbar
  - Sidebar
  - PostCard
  - Button
  - Footer
- pages/
  - Login
  - Home
  - MyPosts
  - CreatePost
  - EditPost
  - PostDetail
  - Profile
  - NotFound
- context/
  - PostContext
- data/
  - posts.json
- assets/
  - images
- App.jsx
- main.jsx

## 5. Component List

- Navbar – Displays the website logo and navigation.
- Sidebar – Provides navigation between pages.
- PostCard – Displays blog post information.
- Button – Reusable action buttons.
- Footer – Displays footer information.
- PostContext – Manages shared blog post data.

## 6. Data Model

### User
- id
- name
- email
- profileImage

### Blog Post
- id
- title
- content
- category
- author
- createdAt
- updatedAt
- status (Draft / Published)
- image

## 7. Build Order

1. Create the basic React and Vite project.
2. Set up the folder structure.
3. Build the Navbar and Sidebar.
4. Create the Login page.
5. Build the Home Dashboard.
6. Create the My Posts page.
7. Build the Create Post page.
8. Implement Edit Post functionality.
9. Create the Post Detail page.
10. Add Profile and 404 pages.
11. Connect localStorage and Context API.
12. Add responsive styling.
13. Test all pages and functionalities.

## 8. Risks

- Managing blog post data across multiple pages.
- Handling unsaved changes.
- Preventing empty blog submissions.
- Maintaining consistent UI design.
- Making the website responsive.
- Managing project scope within 15 weeks.

# 9. /grill-me Review

The project plan was reviewed to identify missing pages, edge cases, mobile usability, accessibility and state management problems.

## Gaps Found and Decisions

| No. | Gap Identified | Decision Taken |
|---|---|---|
| 1 | Missing error page | Add 404 Not Found page |
| 2 | No draft management | Add Draft and Published status |
| 3 | Empty post submission | Add required field validation |
| 4 | Unsaved content | Warn before leaving the editor |
| 5 | Invalid post ID | Display an error message |
| 6 | No mobile navigation | Add hamburger menu |
| 7 | Accessibility issues | Add labels and image alt text |
| 8 | Data storage | Use localStorage |
| 9 | State management | Use React Context API |
| 10 | Scope creep | Focus on core features first |

## 10. Final Decisions

- Follow the existing low-fidelity Figma wireframes.
- Keep the interface simple and user-friendly.
- Allow users to create, edit and delete blog posts.
- Support saving posts as drafts.
- Allow users to publish completed posts.
- Store blog data using localStorage.
- Use mock login without a backend.
- Make the website responsive for mobile, tablet and desktop.
- Use reusable React components.
- Avoid unnecessary advanced features.

## 11. Final Conclusion

The /plan prompt helped create a clear development roadmap for BlogCraft.

The /grill-me review helped identify missing features and possible problems before development.

The final decisions improved the project plan and made it more organised, accessible and realistic for a beginner working within a 15-week schedule.