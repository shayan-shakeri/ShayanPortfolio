import { siteConfig } from "../config/site-config.js";
import { content } from "../data/content.js";
import { initNavigation } from "./navigation.js";
import { initAnimations } from "./animations.js";
import { initInteractions } from "./interactions.js";
import { getInitialLanguage, applyLanguage, initLanguageToggle } from "./i18n.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setText(selector, text) {
  const node = document.querySelector(selector);
  if (node) node.textContent = text;
}

function freshContainer(selector) {
  const node = document.querySelector(selector);
  if (node) node.replaceChildren();
  return node;
}

function renderSiteIdentity() {
  setText("[data-config='monogram']", siteConfig.monogram);
  setText("[data-config='copyright-holder']", siteConfig.copyrightHolder);
  setText("[data-config='name']", siteConfig.name);
  document.title = `${siteConfig.name} · ${siteConfig.title}`;
}

function renderBrand(brandName) {
  const name = brandName || siteConfig.name;
  setText("[data-content='brand-name']", name);
  const logo = document.querySelector(".site-header .monogram");
  if (logo) logo.setAttribute("aria-label", name);
}
function renderNavigation(items) {
  const targets = document.querySelectorAll(
      "[data-content='nav-links'], [data-content='mobile-nav-links'], [data-content='footer-links']",
  );
  for (const container of targets) {
    container.replaceChildren();
    for (const item of items) {
      const li = el("li");
      const a = el("a", "nav-link", item.label);
      a.href = `#${item.id}`;
      a.dataset.navTarget = item.id;
      li.append(a);
      container.append(li);
    }
  }
}

function renderHero(hero) {
  setText("[data-content='hero-label']", hero.label);
  setText("[data-content='hero-headline']", hero.headline);
  setText("[data-content='hero-description']", hero.description);

  const meta = freshContainer("[data-content='hero-meta']");
  if (!meta) return;
  for (const item of hero.meta) {
    const wrapper = el("div");
    wrapper.append(el("dt", null, item.key), el("dd", null, item.value));
    meta.append(wrapper);
  }
}

function renderAbout(about) {
  setText("[data-content='about-title']", about.title);

  const paragraphs = freshContainer("[data-content='about-paragraphs']");
  if (paragraphs) {
    for (const text of about.paragraphs) paragraphs.append(el("p", null, text));
  }

  const highlights = freshContainer("[data-content='about-highlights']");
  if (highlights) {
    for (const text of about.highlights) highlights.append(el("li", null, text));
  }

  const interests = freshContainer("[data-content='about-interests']");
  if (interests) {
    for (const text of about.interests) interests.append(el("span", null, text));
  }
}

function renderExpertise(groups) {
  const grid = freshContainer("[data-content='expertise-grid']");
  if (!grid) return;

  for (const group of groups) {
    const article = el("article", "expertise-group");
    const head = el("header", "expertise-group__head");
    head.append(el("span", "mono", group.number), el("h3", null, group.title));

    const list = el("ul", "expertise-group__items");
    for (const item of group.items) list.append(el("li", null, item));

    article.append(head, list);
    grid.append(article);
  }
}

function renderProjects(projects, ui) {
  const list = freshContainer("[data-content='projects-list']");
  if (!list) return;

  for (const project of projects) {
    const article = el("article", "project");
    const number = el("span", "project__number", project.number);

    const body = el("div", "project__body");
    const titleGroup = el("div");
    titleGroup.append(
        el("span", "project__category", project.category),
        el("h3", "project__name", project.name),
    );
    body.append(titleGroup, el("p", "project__description", project.description));

    const tags = el("ul", "tag-list");
    for (const tech of project.technologies) tags.append(el("li", "tag", tech));
    body.append(tags);

    if (project.link) {
      const link = el("a", "project__link", ui.viewProject);
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      body.append(link);
    }

    article.append(number, body);
    list.append(article);
  }
}

function renderPhilosophy(quote, principles) {
  setText("[data-content='philosophy-quote']", quote);

  const grid = freshContainer("[data-content='principles-grid']");
  if (!grid) return;
  for (const principle of principles) {
    const item = el("article", "principle");
    item.append(
        el("span", "principle__number", principle.number),
        el("h3", "principle__title", principle.title),
        el("p", null, principle.body),
    );
    grid.append(item);
  }
}

function renderContact(labels, ui) {
  const links = freshContainer("[data-content='contact-links']");
  if (!links) return;

  const entries = [
    { label: labels.email, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: labels.github, value: labels.github, href: siteConfig.github },
    { label: labels.linkedin, value: labels.linkedin, href: siteConfig.linkedin },
  ];

  for (const entry of entries) {
    const isPlaceholder = !entry.href || entry.href.includes("TODO") || entry.value.includes("TODO");
    const a = el("a", "contact-link");
    a.href = isPlaceholder ? "#contact" : entry.href;
    if (isPlaceholder) {
      a.setAttribute("aria-disabled", "true");
      a.tabIndex = -1;
      a.title = ui.placeholderTitle;
    } else if (entry.href.startsWith("http")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.append(el("span", "contact-link__label", entry.label), el("span", "contact-link__value", entry.value));
    links.append(a);
  }
}

function renderFooterYear() {
  const year = new Date().getFullYear();
  const start = siteConfig.copyrightStartYear;
  const label = start && start < year ? `${start}–${year}` : `${year}`;
  setText("[data-content='copyright-year']", label);
}

function render(lang) {
  const t = content[lang];
  applyLanguage(lang, t.ui);
  renderBrand(t.hero.brandName);
  renderNavigation(t.nav);
  renderHero(t.hero);
  renderAbout(t.about);
  renderExpertise(t.expertise);
  renderProjects(t.projects, t.ui);
  renderPhilosophy(t.philosophyQuote, t.principles);
  renderContact(t.contact, t.ui);
  renderFooterYear();
}

function init() {
  document.documentElement.classList.add("js-enabled");
  renderSiteIdentity();

  let lang = getInitialLanguage();
  render(lang);
  initLanguageToggle((next) => {
    lang = next;
    render(lang);
  });

  initNavigation();
  initAnimations();
  initInteractions();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}