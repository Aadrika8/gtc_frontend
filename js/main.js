(function () {
  "use strict";

  var hamburger = document.getElementById("hamburger-btn");
  var nav = document.getElementById("main-nav");

  if (hamburger && nav) {
    function toggleNav() {
      var isOpen = document.body.classList.toggle("nav-open");
      hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    hamburger.addEventListener("click", toggleNav);

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (document.body.classList.contains("nav-open")) {
          toggleNav();
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        toggleNav();
      }
    });

    window.addEventListener(
      "resize",
      function () {
        if (window.innerWidth > 920 && document.body.classList.contains("nav-open")) {
          document.body.classList.remove("nav-open");
          hamburger.setAttribute("aria-expanded", "false");
          hamburger.setAttribute("aria-label", "Open menu");
        }
      },
      { passive: true }
    );
  }

  /* ----- Header search ----- */
  var searchBtn = document.querySelector(".header__search");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      var query = window.prompt("Search section: home, shop, fragrances, about, contact");
      if (!query) return;
      var q = query.trim().toLowerCase();
      var targetId = "hero";
      if (q.indexOf("shop") !== -1) targetId = "product";
      else if (q.indexOf("frag") !== -1 || q.indexOf("collect") !== -1) targetId = "collection";
      else if (q.indexOf("about") !== -1 || q.indexOf("choice") !== -1) targetId = "choice";
      else if (q.indexOf("contact") !== -1 || q.indexOf("footer") !== -1) targetId = "contact";

      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  /* ----- Product gallery ----- */
  var slides = [
    { src: "assets/gallery-slide-1.png", alt: "GTG perfume — slide 1" },
    { src: "assets/gallery-slide-2.png", alt: "GTG perfume — slide 2" },
    { src: "assets/gallery-slide-3.png", alt: "GTG perfume — slide 3" },
    { src: "assets/gallery-slide-4.png", alt: "GTG perfume — slide 4" },
  ];

  var galleryRoot = document.querySelector("[data-gallery]");
  if (galleryRoot) {
    var mainImg = document.getElementById("gallery-main-img");
    var prevBtn = galleryRoot.querySelector("[data-gallery-prev]");
    var nextBtn = galleryRoot.querySelector("[data-gallery-next]");
    var dots = galleryRoot.querySelectorAll("[data-gallery-dot]");
    var thumbs = galleryRoot.querySelectorAll("[data-gallery-thumb]");
    var index = 0;
    var activeThumbIndex = 0;

    function setSlide(i, thumbIdx) {
      index = (i + slides.length) % slides.length;
      if (mainImg) {
        mainImg.style.opacity = "0.85";
        mainImg.src = slides[index].src;
        mainImg.alt = slides[index].alt;
        requestAnimationFrame(function () {
          mainImg.style.opacity = "1";
        });
      }
      dots.forEach(function (dot, di) {
        var on = di === index;
        dot.classList.toggle("is-active", on);
        dot.setAttribute("aria-selected", on ? "true" : "false");
      });

      if (typeof thumbIdx === "number" && !isNaN(thumbIdx)) {
        activeThumbIndex = thumbIdx;
      } else {
        // When changing via arrows/dots, keep exactly one thumb active.
        var found = -1;
        thumbs.forEach(function (thumb, ti) {
          if (found !== -1) return;
          var slide = parseInt(thumb.getAttribute("data-slide"), 10);
          if (slide === index) {
            found = ti;
          }
        });
        activeThumbIndex = found === -1 ? 0 : found;
      }

      thumbs.forEach(function (thumb, ti) {
        thumb.classList.toggle("is-active", ti === activeThumbIndex);
      });
    }

    if (mainImg) {
      mainImg.style.transition = "opacity 0.25s ease";
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        setSlide(index - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        setSlide(index + 1);
      });
    }
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var i = parseInt(dot.getAttribute("data-gallery-dot"), 10);
        if (!isNaN(i)) {
          setSlide(i);
        }
      });
    });
    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var slide = parseInt(thumb.getAttribute("data-slide"), 10);
        if (!isNaN(slide)) {
          var ti = parseInt(thumb.getAttribute("data-gallery-thumb"), 10);
          setSlide(slide, isNaN(ti) ? undefined : ti);
        }
      });
    });
  }

  /* ----- Product form: purchase panels + cart URL ----- */
  var BOTTLE_SRC = {
    original: "assets/bottle-original.png",
    lily: "assets/bottle-lily.png",
    rose: "assets/bottle-rose.png",
  };

  function syncIncludedBottle() {
    var form = document.getElementById("product-form");
    var imgSingle = document.getElementById("included-single-bottle");
    var imgDouble = document.getElementById("included-double-bottle");
    if (!form) {
      return;
    }
    var purchaseInput = form.querySelector('input[name="purchase"]:checked');
    if (!purchaseInput) {
      return;
    }
    var v = purchaseInput.value;
    if (v === "single-sub" && imgSingle) {
      var f = form.querySelector('input[name="fragrance"]:checked');
      if (f && BOTTLE_SRC[f.value]) {
        imgSingle.src = BOTTLE_SRC[f.value];
      }
    }
    if (v === "double-sub" && imgDouble) {
      var d1 = form.querySelector('input[name="fragrance-d1"]:checked');
      if (d1 && BOTTLE_SRC[d1.value]) {
        imgDouble.src = BOTTLE_SRC[d1.value];
      }
    }
  }

  var CART_URLS = {
    "original|single-sub": "https://example.com/cart?sku=O-SS&fragrance=original&purchase=single-sub",
    "original|double-sub": "https://example.com/cart?sku=O-DS&fragrance=original&purchase=double-sub",
    "lily|single-sub": "https://example.com/cart?sku=L-SS&fragrance=lily&purchase=single-sub",
    "lily|double-sub": "https://example.com/cart?sku=L-DS&fragrance=lily&purchase=double-sub",
    "rose|single-sub": "https://example.com/cart?sku=R-SS&fragrance=rose&purchase=single-sub",
    "rose|double-sub": "https://example.com/cart?sku=R-DS&fragrance=rose&purchase=double-sub",
  };

  function updateCartLink() {
    var form = document.getElementById("product-form");
    var addToCart = document.getElementById("add-to-cart");
    if (!form || !addToCart) {
      return;
    }
    var purchaseInput = form.querySelector('input[name="purchase"]:checked');
    if (!purchaseInput) {
      return;
    }
    var purchase = purchaseInput.value;
    var fragInput =
      purchase === "double-sub"
        ? form.querySelector('input[name="fragrance-d1"]:checked')
        : form.querySelector('input[name="fragrance"]:checked');
    if (!fragInput) {
      return;
    }
    var key = fragInput.value + "|" + purchase;
    var url = CART_URLS[key];
    if (url) {
      addToCart.setAttribute("href", url);
    }
  }

  function updatePurchasePanels() {
    var form = document.getElementById("product-form");
    var panelSingle = document.getElementById("panel-single");
    var panelDouble = document.getElementById("panel-double");
    var ribbon = document.getElementById("ribbon-most-popular");
    var cardSingle = document.querySelector('[data-sub-card="single-sub"]');
    var cardDouble = document.querySelector('[data-sub-card="double-sub"]');
    if (!form || !panelSingle || !panelDouble) {
      return;
    }
    var purchaseInput = form.querySelector('input[name="purchase"]:checked');
    if (!purchaseInput) {
      return;
    }
    var v = purchaseInput.value;

    form.classList.remove("product-form--double");

    if (cardSingle) {
      cardSingle.classList.toggle("is-selected", v === "single-sub");
    }
    if (cardDouble) {
      cardDouble.classList.toggle("is-selected", v === "double-sub");
    }

    if (v === "single-sub") {
      panelSingle.hidden = false;
      panelDouble.hidden = true;
      if (ribbon) {
        ribbon.hidden = false;
      }
    } else if (v === "double-sub") {
      form.classList.add("product-form--double");
      panelSingle.hidden = true;
      panelDouble.hidden = false;
      if (ribbon) {
        ribbon.hidden = true;
      }
    }
  }

  function syncFragranceHighlight(form) {
    if (!form) {
      return;
    }
    form.querySelectorAll(".fragrance-pick").forEach(function (group) {
      group.querySelectorAll(".fragrance-pick__opt").forEach(function (opt) {
        var inp = opt.querySelector('input[type="radio"]');
        opt.classList.toggle("is-picked", inp && inp.checked);
      });
    });
  }

  var productForm = document.getElementById("product-form");
  if (productForm) {
    productForm.addEventListener("change", function () {
      updateCartLink();
      updatePurchasePanels();
      syncFragranceHighlight(productForm);
      syncIncludedBottle();
    });
    updateCartLink();
    updatePurchasePanels();
    syncFragranceHighlight(productForm);
    syncIncludedBottle();
  }

  /* ----- Add to cart feedback ----- */
  var addToCartBtn = document.getElementById("add-to-cart");
  var cartFeedback = document.getElementById("cart-feedback");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var form = document.getElementById("product-form");
      if (!form) return;

      var purchaseInput = form.querySelector('input[name="purchase"]:checked');
      var purchase = purchaseInput ? purchaseInput.value : "single-sub";
      var fragranceInput =
        purchase === "double-sub"
          ? form.querySelector('input[name="fragrance-d1"]:checked')
          : form.querySelector('input[name="fragrance"]:checked');
      var fragrance = fragranceInput ? fragranceInput.value : "original";

      var item = {
        fragrance: fragrance,
        purchase: purchase,
        addedAt: new Date().toISOString(),
      };

      try {
        var cart = JSON.parse(localStorage.getItem("gtg-cart") || "[]");
        cart.push(item);
        localStorage.setItem("gtg-cart", JSON.stringify(cart));
      } catch (err) {
        // localStorage might be blocked; still show feedback.
      }

      if (cartFeedback) {
        cartFeedback.textContent = "Added to cart successfully.";
      }
    });
  }

  /* ----- Our Collection accordion ----- */
  var accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    var cards = accordion.querySelectorAll("[data-acc-card]");
    var items = accordion.querySelectorAll("[data-acc-item]");
    var panels = accordion.querySelectorAll("[data-acc-panel]");

    function setOpen(openIndex) {
      // Defensive: if markup order ever changes, re-query so indices stay aligned.
      cards = accordion.querySelectorAll("[data-acc-card]");
      items = accordion.querySelectorAll("[data-acc-item]");
      panels = accordion.querySelectorAll("[data-acc-panel]");

      cards.forEach(function (card, i) {
        card.classList.toggle("is-open", i === openIndex);
      });
      items.forEach(function (btn, i) {
        var isOpen = i === openIndex;
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        var icon = btn.querySelector(".collection-accordion__icon");
        if (icon) {
          icon.textContent = isOpen ? "–" : "+";
        }
      });
      panels.forEach(function (panel, i) {
        panel.hidden = i !== openIndex;
      });
    }

    items.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        setOpen(i);
      });
    });

    // Ensure first is open to match Figma.
    setOpen(0);
  }

  /* ----- Newsletter form ----- */
  var newsletterForm = document.querySelector(".site-footer__form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var emailInput = newsletterForm.querySelector('input[type="email"]');
      if (!emailInput) return;
      var email = (emailInput.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        emailInput.focus();
        emailInput.setCustomValidity("Please enter a valid email address.");
        emailInput.reportValidity();
        return;
      }
      emailInput.setCustomValidity("");
      var note = document.querySelector(".site-footer__note");
      if (note) {
        note.textContent = "Thanks for subscribing. Please check your inbox.";
      }
      newsletterForm.reset();
    });
  }
})();
