class CartDrawer extends HTMLElement {
  constructor() {
    super();

    this.addEventListener("keyup", (evt) => evt.code === "Escape" && this.close());
    this.querySelector("#CartDrawer-Overlay").addEventListener("click", this.close.bind(this));
    this.setHeaderCartIconAccessibility();
  }

  setHeaderCartIconAccessibility() {
    const cartLink = document.querySelector("#cart-icon-bubble");
    cartLink.setAttribute("role", "button");
    cartLink.setAttribute("aria-haspopup", "dialog");
    cartLink.addEventListener("click", (event) => {
      event.preventDefault();
      this.open(cartLink);
    });
    cartLink.addEventListener("keydown", (event) => {
      if (event.code.toUpperCase() === "SPACE") {
        event.preventDefault();
        this.open(cartLink);
      }
    });
  }

  open(triggeredBy) {
    // Fetch cart and push view_cart GA4 event
    fetch(window.Shopify?.routes?.root ? window.Shopify.routes.root + "cart.js" : "/cart.js")
      .then((response) => response.json())
      .then((cart) => {
        if (window.dataLayer && cart.items && cart.items.length > 0) {
          const cartItems = cart.items.map((item, index) => ({
            item_id: "shopify_US_" + item.product_id + "_" + item.variant_id,
            item_name: item.product_title || item.title,
            item_brand: item.vendor || "",
            price:
              (item.final_price !== undefined
                ? item.final_price
                : item.discounted_price !== undefined
                  ? item.discounted_price
                  : item.price) / 100,
            quantity: item.quantity,
            index: index,
          }));

          window.dataLayer.push({ecommerce: null});
          window.dataLayer.push({
            event: "view_cart",
            ecommerce: {
              currency: cart.currency || window.Shopify?.currency?.active || "USD",
              value: cart.total_price / 100,
              items: cartItems,
            },
          });
          console.log("GA4 view_cart fired for cart drawer", {items: cartItems});
        }
      })
      .catch((e) => console.error("GA4 view_cart Error:", e));

    // Close desktop menu
    document.querySelector(".mega-menu__content__bg.active")?.click();
    if (triggeredBy) this.setActiveElement(triggeredBy);
    const cartDrawerNote = this.querySelector('[id^="Details-"] summary');
    if (cartDrawerNote && !cartDrawerNote.hasAttribute("role")) this.setSummaryAccessibility(cartDrawerNote);
    // here the animation doesn't seem to always get triggered. A timeout seem to help
    setTimeout(() => {
      this.classList.add("animate", "active");
    });

    this.addEventListener(
      "transitionend",
      () => {
        const containerToTrapFocusOn = this.classList.contains("is-empty")
          ? this.querySelector(".drawer__inner-empty")
          : document.getElementById("CartDrawer");
        const focusElement = this.querySelector(".drawer__inner") || this.querySelector(".drawer__close");
        trapFocus(containerToTrapFocusOn, focusElement);
      },
      {once: true},
    );

    document.body.classList.add("overflow-hidden");
    document.querySelector(".quickshop-drawer").classList.remove("active");
  }

  close() {
    this.classList.remove("active");
    removeTrapFocus(this.activeElement);
    document.body.classList.remove("overflow-hidden");
    document.querySelector(".drawer__inner").classList.remove("active");
    this.closeLeadTimeDrawer();
    this.hideAllLeadTimeDrawers();
  }

  setSummaryAccessibility(cartDrawerNote) {
    cartDrawerNote.setAttribute("role", "button");
    cartDrawerNote.setAttribute("aria-expanded", "false");

    if (cartDrawerNote.nextElementSibling.getAttribute("id")) {
      cartDrawerNote.setAttribute("aria-controls", cartDrawerNote.nextElementSibling.id);
    }

    cartDrawerNote.addEventListener("click", (event) => {
      event.currentTarget.setAttribute("aria-expanded", !event.currentTarget.closest("details").hasAttribute("open"));
    });

    cartDrawerNote.parentElement.addEventListener("keyup", onKeyUpEscape);
  }

  renderContents(parsedState) {
    this.querySelector(".drawer__inner").classList.contains("is-empty") &&
      this.querySelector(".drawer__inner").classList.remove("is-empty");
    this.productId = parsedState.id;
    this.getSectionsToRender().forEach((section) => {
      const sectionElement = section.selector
        ? document.querySelector(section.selector)
        : document.getElementById(section.id);
      sectionElement.innerHTML = this.getSectionInnerHTML(parsedState.sections[section.id], section.selector);
    });

    setTimeout(() => {
      this.querySelector("#CartDrawer-Overlay").addEventListener("click", this.close.bind(this));
      this.open();
    });
  }

  getSectionInnerHTML(html, selector = ".shopify-section") {
    return new DOMParser().parseFromString(html, "text/html").querySelector(selector).innerHTML;
  }

  getSectionsToRender() {
    return [
      {
        id: "cart-drawer",
        selector: "#CartDrawer",
      },
      {
        id: "cart-icon-bubble",
      },
    ];
  }

  getSectionDOM(html, selector = ".shopify-section") {
    return new DOMParser().parseFromString(html, "text/html").querySelector(selector);
  }

  setActiveElement(element) {
    this.activeElement = element;
  }

  closeLeadTimeDrawer() {
    const theLeadTimeDrawer = document.getElementById("leadTimeDrawer");
    theLeadTimeDrawer.classList.remove("active");
    this.hideAllLeadTimeDrawers();
  }

  hideAllLeadTimeDrawers() {
    const elements = document.querySelectorAll(".lead-time-content");

    // Loop through the NodeList and hide each element
    elements.forEach((element) => {
      element.style.display = "none"; // Hides the element
    });
  }

  openLeadTimeDrawer(trigger) {
    const panelID = trigger.srcElement.getAttribute("data-drawer-panel");
    const thePanel = document.getElementById(panelID);
    const theLeadTimeDrawer = document.getElementById("leadTimeDrawer");
    if (thePanel) {
      this.hideAllLeadTimeDrawers();
      thePanel.style.display = "block";
      theLeadTimeDrawer.classList.add("active");
    }
  }
}

customElements.define("cart-drawer", CartDrawer);

class CartDrawerItems extends CartItems {
  getSectionsToRender() {
    return [
      {
        id: "CartDrawer",
        section: "cart-drawer",
        selector: ".drawer__inner",
      },
      {
        id: "cart-icon-bubble",
        section: "cart-icon-bubble",
        selector: ".shopify-section",
      },
    ];
  }
}

customElements.define("cart-drawer-items", CartDrawerItems);
