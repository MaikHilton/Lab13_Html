import "./responsive.js";
import { loadBlogPosts } from "./loadLogic.js";
document.addEventListener("DOMContentLoaded", () => {
    console.log("Блог адаптовано під пристрої. TypeScript працює.");
    void loadBlogPosts();
});
//# sourceMappingURL=main.js.map