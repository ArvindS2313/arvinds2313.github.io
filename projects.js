import { marked } from "https://cdn.jsdelivr.net/npm/marked@15.0.7/lib/marked.esm.js";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify@3.2.6/dist/purify.es.mjs";

const projectTitles = document.querySelector(".project-titles");
const projectContent = document.querySelector("#project-content");

async function findProjectFiles() {
    const directoryUrl = new URL("projects/", document.baseURI);
    const response = await fetch(directoryUrl);
    if (!response.ok) {
        throw new Error(`Unable to list projects/: ${response.status} ${response.statusText}`);
    }

    const directoryPage = new DOMParser().parseFromString(await response.text(), "text/html");
    const directoryPath = directoryUrl.pathname;
    const projectFiles = Array.from(directoryPage.querySelectorAll("a[href]"))
        .map(link => new URL(link.getAttribute("href"), directoryUrl))
        .filter(url =>
            url.origin === directoryUrl.origin &&
            url.pathname.startsWith(directoryPath) &&
            !url.pathname.slice(directoryPath.length).includes("/") &&
            /\.md$/i.test(url.pathname)
        );

    if (projectFiles.length === 0) {
        throw new Error("No Markdown project files found in projects/.");
    }

    return projectFiles.map(url => url.href);
}

function getFirstHeading(markdown) {
    const heading = markdown.split(/\r?\n/).find(line => /^#\s+/.test(line));
    return heading?.replace(/^#\s+/, "").trim() ?? "";
}

async function loadProject(path) {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error(`Unable to load ${path}: ${response.status} ${response.statusText}`);
    }

    const markdown = await response.text();
    const title = getFirstHeading(markdown);
    if (!title) {
        throw new Error(`${path} does not contain a level-one heading.`);
    }

    return { title, markdown };
}

async function initializeProjectViewer() {
    try {
        const projectFiles = await findProjectFiles();
        const projects = await Promise.all(projectFiles.map(loadProject));

        projects.forEach(project => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = project.title;
            button.addEventListener("click", () => {
                projectContent.innerHTML = DOMPurify.sanitize(marked.parse(project.markdown));
            });
            projectTitles.append(button);
        });
    } catch (error) {
        projectContent.textContent = "Unable to load project descriptions.";
        console.error(error);
    }
}

initializeProjectViewer();