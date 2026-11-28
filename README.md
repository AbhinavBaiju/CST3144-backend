# Perch Backend API

Express.js and MongoDB Atlas REST API for the Perch After School Arts & Crafts Club.

## Links

- **Vue.js GitHub Repository:** https://github.com/AbhinavBaiju/CST3144
- **GitHub Pages URL:** https://abhinavbaiju.github.io/CST3144/
- **Express.js GitHub Repository:** https://github.com/AbhinavBaiju/CST3144-backend
- **Render.com Lessons Route:** https://m01038894-after-school.onrender.com/lessons

## Routes

| Method | Path | Description |
|---|---|---|
| `GET` | `/` | Root status message |
| `GET` | `/lessons` | Return all lessons from the `lesson` collection |
| `POST` | `/orders` | Save a new order into the `order` collection |
| `PUT` | `/lessons/:id` | Update any attribute(s) of a lesson by ObjectId |
| `GET` | `/search?q=...` | Search lessons by topic, location, price or space |
| `GET` | `/teachers` | Return all teachers from the `teacher` collection |
| `GET` | `/teachers/:id/lessons` | Return all lessons taught by a teacher |
| `GET` | `/enrolment/:lessonid` | Return total purchased spaces for a lesson |
| `GET` | `/images/:filename` | Serve a lesson image or return 404 if missing |

## Seed Data

- Initial seed files are in `data/lessons.json` and `data/teachers.json`.
