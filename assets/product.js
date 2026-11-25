/* Puabi theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Product and media behaviour: variant re-render, stage gallery and loupe, engraving and gift fields,
  deferred media, ambient video, recommendations, pickup.
  Loaded on demand by theme.js.
*/

const { announce, parseHTML, strings = {}, routes = {}, afterAdd, readJSON, cartSectionIds } = window.Puabi || {};
const defineOnce = (name, constructor) => {
  if (!customElements.get(name)) customElements.define(name, constructor);
};

/* ---------- Product: variant changes re-render from the server ---------- */
class ClProduct extends HTMLElement {
  connectedCallback() {
    this.addEventListener('change', (event) => {
      if (event.target.matches('[data-cl-option]')) this.onOptionChange(event.target);
    });
    this.setupModels();
    this.setupStage();
    this.setupPersonal();
    this.addEventListener('click', (event) => {
      const zoom = event.target.closest('[data-cl-zoom]');
      if (zoom) {
        this.lightboxOpener = zoom;
        this.openLightbox(zoom.closest('.cl-gallery__frame'));
        return;
      }
      const thumb = event.target.closest('[data-cl-thumb]');
      if (thumb) {
        this.showMedia(thumb.dataset.clThumb);
        return;
      }
      const step = event.target.closest('[data-cl-stage-step]');
      if (step) this.stepStage(Number(step.dataset.clStageStep));
    });
  }

  /* Stage: thumbnails follow the image in view, and the loupe magnifies under the pointer. */
  setupStage() {
    const gallery = this.querySelector('[data-cl-gallery]');
    const stage = gallery?.querySelector('[data-cl-stage]');
    if (!stage) return;
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) this.markThumb(entry.target.dataset.mediaId);
      });
    }, { root: stage, threshold: 0.6 });
    stage.querySelectorAll('.cl-gallery__frame[data-media-id]').forEach((frame) => this.observer.observe(frame));

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (gallery.dataset.zoom !== 'loupe' || !canHover) return;
    stage.addEventListener('pointermove', (event) => {
      const zoom = event.target.closest('[data-cl-zoom]');
      if (!zoom) return;
      const box = zoom.getBoundingClientRect();
      zoom.style.setProperty('--cl-zoom-x', `${((event.clientX - box.left) / box.width) * 100}%`);
      zoom.style.setProperty('--cl-zoom-y', `${((event.clientY - box.top) / box.height) * 100}%`);
      if (zoom.classList.contains('is-loupe')) return;
      zoom.classList.add('is-loupe');
      // Ask the browser for a sharper file the first time a close-up is shown.
      const img = zoom.querySelector('img');
      if (img && !img.dataset.closeUp) {
        img.dataset.closeUp = 'true';
        img.sizes = `${Math.round(box.width * 2.5)}px`;
      }
    });
    stage.addEventListener('pointerout', (event) => {
      const zoom = event.target.closest('[data-cl-zoom]');
      if (zoom && !zoom.contains(event.relatedTarget)) zoom.classList.remove('is-loupe');
    });
  }

  markThumb(mediaId) {
    this.querySelectorAll('[data-cl-thumb]').forEach((thumb) => {
      if (thumb.dataset.clThumb === String(mediaId)) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
  }

  stepStage(direction) {
    const frames = [...this.querySelectorAll('[data-cl-stage] .cl-gallery__frame[data-media-id]:not([hidden])')];
    if (!frames.length) return;
    const current = this.querySelector('[data-cl-thumb][aria-current="true"]')?.dataset.clThumb;
    const index = Math.max(0, frames.findIndex((frame) => frame.dataset.mediaId === current));
    const next = frames[(index + direction + frames.length) % frames.length];
    this.showMedia(next.dataset.mediaId);
  }

  /* Engraving preview and the gift note, which is only sent when gift wrap is ticked. */
  setupPersonal() {
    this.addEventListener('input', (event) => {
      if (!event.target.matches('[data-cl-engrave]')) return;
      const preview = event.target.closest('.cl-field')?.querySelector('[data-cl-engrave-preview]');
      if (preview) preview.textContent = event.target.value.trim() || preview.dataset.empty || '';
    });
    const sync = (toggle) => {
      const message = toggle.closest('[data-cl-personal]')?.querySelector('[data-cl-gift-message]');
      if (message) message.disabled = !toggle.checked;
    };
    this.querySelectorAll('[data-cl-gift-toggle]').forEach(sync);
    this.addEventListener('change', (event) => {
      if (event.target.matches('[data-cl-gift-toggle]')) sync(event.target);
    });
  }

  selectedValueIds() {
    const ids = [];
    this.querySelectorAll('[data-cl-picker] fieldset, [data-cl-picker] select').forEach((group) => {
      const chosen = group.tagName === 'SELECT' ? group.selectedOptions[0] : group.querySelector('input:checked');
      if (chosen?.dataset.optionValueId) ids.push(chosen.dataset.optionValueId);
    });
    return ids;
  }

  async onOptionChange(target) {
    const chosen = target.tagName === 'SELECT' ? target.selectedOptions[0] : target;
    const productUrl = chosen?.dataset.productUrl;
    const featured = Boolean(this.closest('.cl-featured-product'));
    if (productUrl && productUrl !== this.dataset.url && !featured) {
      // Combined listing: the value belongs to a sibling product, so go there.
      window.location.href = `${productUrl}?option_values=${this.selectedValueIds().join(',')}`;
      return;
    }
    const focusedId = document.activeElement?.id;
    this.controller?.abort();
    this.controller = new AbortController();
    this.setAttribute('aria-busy', 'true');
    try {
      const url = `${productUrl || this.dataset.url}?option_values=${this.selectedValueIds().join(',')}&section_id=${this.dataset.sectionId}`;
      const html = await (await fetch(url, { signal: this.controller.signal })).text();
      const doc = parseHTML(html);
      this.querySelectorAll('[data-cl-swap]').forEach((region) => {
        const fresh = doc.querySelector(`[data-cl-swap="${region.dataset.clSwap}"]`);
        if (fresh) region.replaceWith(fresh);
      });
      const picker = this.querySelector('[data-variant-id]');
      if (picker) {
        if (!featured && picker.dataset.variantId) {
          const params = new URLSearchParams(window.location.search);
          params.delete('option_values');
          params.set('variant', picker.dataset.variantId);
          window.history.replaceState({}, '', `${window.location.pathname}?${params}`);
        }
        if (this.querySelector('[data-cl-gallery][data-colour-filter="true"]')) this.filterGallery();
        else this.showMedia(picker.dataset.variantMedia);
      }
      if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
    } catch (error) {
      if (error.name !== 'AbortError') announce(strings.error);
    } finally {
      this.removeAttribute('aria-busy');
    }
  }

  /* Shows only the selected colour's media, using the same rules as snippets/product-gallery.liquid. */
  filterGallery() {
    const checked = this.querySelector('[data-cl-colour-option] input:checked');
    const colour = checked ? checked.value.trim().toLowerCase() : '';
    const frames = [...this.querySelectorAll('.cl-gallery__frame[data-media-id]')];
    if (!frames.length) return;
    const byAlt = frames.filter((frame) => frame.dataset.altColour === colour);
    const byGroup = frames.filter((frame) => frame.dataset.group === colour);
    // Variant image groups first (language independent), alt text second, everything last.
    const visible = colour && byGroup.length ? byGroup : colour && byAlt.length ? byAlt : frames;
    frames.forEach((frame) => {
      frame.hidden = !visible.includes(frame);
      const thumb = this.querySelector(`[data-thumb-for="${frame.dataset.mediaId}"]`);
      if (thumb) thumb.hidden = frame.hidden;
    });
    this.markThumb(visible[0]?.dataset.mediaId);
    const pad = (n) => String(n).padStart(2, '0');
    visible.forEach((frame, index) => {
      const count = frame.querySelector('[data-cl-count]');
      if (count) count.textContent = `${pad(index + 1)} / ${pad(visible.length)}`;
      frame.querySelectorAll('img').forEach((img) => { if (index === 0) img.loading = 'eager'; });
    });
    const sheet = frames[0].parentElement;
    if (sheet.scrollWidth > sheet.clientWidth + 1) sheet.scrollTo({ left: 0, behavior: 'auto' });
  }

  /* Lightbox over the frames that are currently shown, with swipe, arrows and keys. */
  openLightbox(fromFrame) {
    const dialog = this.querySelector('.cl-lightbox') || document.getElementById(`Lightbox-${this.dataset.sectionId}`);
    const track = dialog?.querySelector('[data-cl-lightbox-track]');
    if (!dialog || !track) return;
    const frames = [...this.querySelectorAll('.cl-gallery__frame[data-media-id]:not([hidden])')].filter((frame) => frame.querySelector('[data-cl-zoom] img'));
    track.replaceChildren(...frames.map((frame) => {
      const slide = document.createElement('figure');
      slide.className = 'cl-lightbox__slide';
      const img = frame.querySelector('[data-cl-zoom] img').cloneNode();
      img.sizes = '100vw';
      img.loading = 'eager';
      img.removeAttribute('style');
      slide.append(img);
      return slide;
    }));
    const count = dialog.querySelector('[data-cl-lightbox-count]');
    const current = () => Math.round(Math.abs(track.scrollLeft) / Math.max(track.clientWidth, 1));
    const update = () => { if (count) count.textContent = `${current() + 1} / ${frames.length}`; };
    const go = (index) => {
      const target = track.children[Math.max(0, Math.min(index, frames.length - 1))];
      target?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'auto' });
      update();
    };
    if (!dialog.dataset.ready) {
      dialog.dataset.ready = 'true';
      track.addEventListener('scroll', () => { window.clearTimeout(this.lightboxTimer); this.lightboxTimer = window.setTimeout(update, 80); }, { passive: true });
      dialog.addEventListener('click', (event) => {
        const step = event.target.closest('[data-cl-lightbox-step]');
        if (step) go(current() + Number(step.dataset.clLightboxStep));
        // Tap or click a photo to look closer, again to step back.
        const photo = event.target.closest('.cl-lightbox__slide img');
        if (photo) {
          const box = photo.getBoundingClientRect();
          photo.style.transformOrigin = `${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`;
          photo.parentElement.classList.toggle('is-zoomed');
        }
      });
      dialog.addEventListener('close', () => this.lightboxOpener?.focus({ preventScroll: true }));
      dialog.addEventListener('keydown', (event) => {
        const rtl = document.dir === 'rtl';
        if (event.key === 'ArrowRight') go(current() + (rtl ? -1 : 1));
        if (event.key === 'ArrowLeft') go(current() + (rtl ? 1 : -1));
      });
    }
    dialog.showModal();
    go(Math.max(0, frames.indexOf(fromFrame)));
    track.focus({ preventScroll: true });
  }

  showMedia(mediaId) {
    if (!mediaId) return;
    const frame = this.querySelector(`[data-media-id="${mediaId}"]`);
    const sheet = frame?.parentElement;
    if (!frame || !sheet) return;
    this.querySelectorAll('.cl-gallery__frame.is-current').forEach((el) => el.classList.remove('is-current'));
    frame.classList.add('is-current');
    this.markThumb(mediaId);
    const scrolls = sheet.scrollWidth > sheet.clientWidth + 1;
    if (scrolls) {
      const start = sheet.getBoundingClientRect();
      const box = frame.getBoundingClientRect();
      const delta = document.dir === 'rtl' ? box.right - start.right : box.left - start.left;
      sheet.scrollBy({ left: delta, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } else {
      sheet.prepend(frame);
    }
  }

  setupModels() {
    const json = this.querySelector('[data-cl-models]');
    if (!json || !window.Shopify?.loadFeatures) return;
    window.Shopify.loadFeatures([{
      name: 'shopify-xr',
      version: '1.0',
      onLoad: (error) => {
        if (error || !window.ShopifyXR) return;
        window.ShopifyXR.addModels(JSON.parse(json.textContent));
        window.ShopifyXR.setupXRElements();
      }
    }]);
  }
}
defineOnce('cl-product', ClProduct);

/* ---------- Deferred media: video and 3D load on request ---------- */
class ClDeferredMedia extends HTMLElement {
  connectedCallback() {
    this.querySelector('[data-cl-load]')?.addEventListener('click', () => this.load(), { once: true });
  }

  load() {
    const template = this.querySelector('template');
    const poster = this.querySelector('[data-cl-load]');
    if (!template || !poster) return null;
    const content = template.content.firstElementChild.cloneNode(true);
    poster.replaceWith(content);
    const media = content.matches('video, iframe, model-viewer') ? content : content.querySelector('video, iframe, model-viewer');
    if (media?.tagName === 'VIDEO') media.play().catch(() => {});
    media?.focus?.();
    return content;
  }
}
defineOnce('cl-deferred-media', ClDeferredMedia);

class ClModel extends ClDeferredMedia {
  load() {
    const content = super.load();
    if (!content || !window.Shopify?.loadFeatures) return content;
    window.Shopify.loadFeatures([{
      name: 'model-viewer-ui',
      version: '1.0',
      onLoad: (error) => {
        if (error || !window.Shopify.ModelViewerUI) return;
        const viewer = content.matches('model-viewer') ? content : content.querySelector('model-viewer');
        if (viewer) new window.Shopify.ModelViewerUI(viewer);
      }
    }]);
    return content;
  }
}
defineOnce('cl-model', ClModel);

/* ---------- Recommendations (related and complementary) ---------- */
class ClRecommendations extends HTMLElement {
  connectedCallback() {
    if (!this.dataset.url || this.dataset.loaded) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      this.load();
    }, { rootMargin: '0px 0px 600px 0px' });
    observer.observe(this);
  }

  async load() {
    this.dataset.loaded = 'true';
    try {
      const doc = parseHTML(await (await fetch(this.dataset.url)).text());
      const selector = this.dataset.block ? `cl-recommendations[data-block="${this.dataset.block}"]` : 'cl-recommendations';
      const fresh = doc.querySelector(selector);
      if (fresh && fresh.innerHTML.trim()) this.innerHTML = fresh.innerHTML;
    } catch (error) {
      // Recommendations are optional, so a failed request leaves the page unchanged.
    }
  }
}
defineOnce('cl-recommendations', ClRecommendations);

/* ---------- Pickup availability ---------- */
class ClPickup extends HTMLElement {
  async connectedCallback() {
    if (!this.dataset.url) return;
    try {
      const response = await fetch(this.dataset.url);
      if (!response.ok) return;
      const section = parseHTML(await response.text()).querySelector('.shopify-section');
      this.innerHTML = section ? section.innerHTML.trim() : '';
    } catch (error) {
      this.innerHTML = '';
    }
  }
}
defineOnce('cl-pickup', ClPickup);

/* ---------- Ambient hero video with pause control ---------- */
class ClAmbientVideo extends HTMLElement {
  connectedCallback() {
    this.video = this.querySelector('video');
    this.button = this.querySelector('[data-cl-pause]');
    if (!this.video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.video.removeAttribute('autoplay');
      this.video.pause();
    }
    this.sync();
    this.button?.addEventListener('click', () => {
      if (this.video.paused) this.video.play().catch(() => {}); else this.video.pause();
      this.sync();
    });
  }

  sync() { this.button?.setAttribute('aria-pressed', String(this.video.paused)); }
}
defineOnce('cl-ambient-video', ClAmbientVideo);

/* ---------- Product form ---------- */
class ClProductForm extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('form');
    this.form?.addEventListener('submit', (event) => this.submit(event));
  }

  async submit(event) {
    event.preventDefault();
    const button = this.form.querySelector('[type="submit"]');
    const error = this.form.querySelector('[data-cl-error]');
    if (!button || button.getAttribute('aria-busy') === 'true') return;
    button.setAttribute('aria-busy', 'true');
    error.hidden = true;
    const body = new FormData(this.form);
    body.append('sections', cartSectionIds().join(','));
    body.append('sections_url', window.location.pathname);
    try {
      const response = await fetch(`${routes.cartAdd}.js`, { method: 'POST', headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, body });
      afterAdd(await readJSON(response));
    } catch (err) {
      error.textContent = err.message;
      error.hidden = false;
    } finally {
      button.removeAttribute('aria-busy');
    }
  }
}
defineOnce('cl-product-form', ClProductForm);
