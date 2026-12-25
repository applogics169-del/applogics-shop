// Mobile navigation plus the data-driven APPLOGICS product catalogue.
const menu = document.querySelector("[data-menu-button]");
const links = document.querySelector("[data-nav-links]");
if (menu && links) {
  menu.addEventListener("click", () => {
    const open = links.dataset.open !== "true";
    links.dataset.open = String(open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "CLOSE" : "MENU";
  });
  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      links.dataset.open = "false";
      menu.setAttribute("aria-expanded", "false");
      menu.textContent = "MENU";
    }
  });
}

if (document.body.dataset.store === "true") {
  const grid = document.querySelector("#product-grid");
  const search = document.querySelector("#shop-search");
  const category = document.querySelector("#shop-category");
  const price = document.querySelector("#shop-price");
  const sort = document.querySelector("#shop-sort");
  const status = document.querySelector("#shop-status");
  const empty = document.querySelector("#shop-empty");
  const reset = document.querySelector("#shop-reset");
  const emptyReset = document.querySelector("#empty-reset");
  let products = [];

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function productCard(product) {
    const card = element("article", "product-card");
    card.dataset.productId = product.id;
    const art = element("div", "product-art");
    const image = element("img");
    image.src = product.image;
    image.alt = product.imageAlt;
    image.width = product.imageWidth ?? 1080;
    image.height = product.imageHeight ?? 2400;
    if (product.imageClass) image.classList.add(product.imageClass);
    image.loading = "lazy";
    art.append(image);
    const content = element("div", "product-content");
    content.append(element("span", "product-category mono", `${product.category} / ${product.kind}`));
    content.append(element("h3", "", product.name));
    content.append(element("p", "product-summary", product.summary));
    const tags = element("ul", "product-tags");
    for (const label of [product.platform, product.version, ...product.tags.slice(0, 2)]) {
      tags.append(element("li", "mono", label));
    }
    content.append(tags);
    const footer = element("div", "product-footer");
    const priceLabel = element("strong", "product-price", product.priceLabel);
    priceLabel.setAttribute("aria-label", product.availability === "free" ? "Free product" : `Price ${product.priceLabel}`);
    footer.append(priceLabel);
    const actions = element("div", "product-actions");
    const details = element("a", "button", "Details + updates");
    details.href = product.detailsUrl;
    actions.append(details);
    if (product.demoUrl) {
      const demo = element("a", "button button-primary", product.actionLabel ?? "Try free demo");
      demo.href = product.demoUrl;
      actions.append(demo);
    } else if (product.availability === "free" && product.downloadUrl) {
      const download = element("a", "button button-primary", "Download free");
      download.href = product.downloadUrl;
      download.setAttribute("download", "");
      actions.append(download);
    } else if (product.availability === "paid" && product.storeUrl) {
      const buy = element("a", "button button-primary", `Buy on itch.io · ${product.priceLabel}`);
      buy.href = product.storeUrl;
      buy.target = "_blank";
      buy.rel = "noopener";
      actions.append(buy);
    } else if (product.availability === "paid") {
      actions.append(element("span", "muted", "Purchase link not yet available"));
    }
    footer.append(actions);
    content.append(footer);
    card.append(art, content);
    return card;
  }

  function filteredProducts() {
    const query = search.value.trim().toLowerCase();
    const selectedCategory = category.value;
    const selectedPrice = price.value;
    const filtered = products.filter(product => {
      const haystack = [product.name, product.kind, product.category, product.summary, ...product.tags].join(" ").toLowerCase();
      return (!query || haystack.includes(query)) &&
        (selectedCategory === "all" || product.category === selectedCategory) &&
        (selectedPrice === "all" || product.availability === selectedPrice);
    });
    return filtered.sort((a, b) => {
      if (sort.value === "name") return a.name.localeCompare(b.name);
      if (sort.value === "price-low") return a.price - b.price || a.name.localeCompare(b.name);
      return a.featuredOrder - b.featuredOrder;
    });
  }

  function render() {
    const visible = filteredProducts();
    grid.replaceChildren(...visible.map(productCard));
    const hasFilters = search.value.trim() || category.value !== "all" || price.value !== "all" || sort.value !== "featured";
    status.textContent = `${visible.length} ${visible.length === 1 ? "PRODUCT" : "PRODUCTS"} SHOWN`;
    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    reset.hidden = !hasFilters;
  }

  function resetFilters() {
    search.value = "";
    category.value = "all";
    price.value = "all";
    sort.value = "featured";
    render();
    search.focus();
  }

  for (const control of [search, category, price, sort]) {
    control.addEventListener(control === search ? "input" : "change", render);
  }
  reset.addEventListener("click", resetFilters);
  emptyReset.addEventListener("click", resetFilters);

  try {
    const response = await fetch("./assets/apps.json");
    if (!response.ok) throw new Error(`Catalogue request failed: ${response.status}`);
    products = await response.json();
    const categories = [...new Set(products.map(product => product.category))].sort();
    for (const name of categories) {
      const option = element("option", "", name);
      option.value = name;
      category.append(option);
    }
    render();
  } catch (error) {
    status.textContent = "CATALOGUE UNAVAILABLE — PLEASE RELOAD";
    empty.hidden = false;
    empty.querySelector("h3").textContent = "The catalogue could not be loaded.";
    empty.querySelector("p").textContent = "Check your connection and reload. The TuxDeck release page remains available from the navigation.";
    emptyReset.hidden = true;
    console.error(error);
  }
}
