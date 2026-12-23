const TOKEN_KEY = 'velarina_cms_token';

const state = {
  token: localStorage.getItem(TOKEN_KEY) || '',
  tab: 'site',
  portfolio: null,
  media: [],
};

const loginView = document.getElementById('login-view');
const appView = document.getElementById('app-view');
const tabTitle = document.getElementById('tab-title');
const tabBody = document.getElementById('tab-body');
const toast = document.getElementById('status-toast');

function showToast(msg = 'Saved') {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function api(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (state.token) {
    headers.Authorization = `Bearer ${state.token}`;
  }
  if (!(options.body instanceof FormData) && options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && url !== '/api/auth/login') {
    logout();
    throw new Error('Session expired.');
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadData() {
  state.portfolio = await api('/api/portfolio');
  if (state.tab === 'media') {
    const res = await api('/api/admin/media');
    state.media = res.items || [];
  }
}

function logout() {
  state.token = '';
  localStorage.removeItem(TOKEN_KEY);
  appView.hidden = true;
  loginView.hidden = false;
}

function renderSiteTab() {
  tabTitle.textContent = 'Site & profile';
  const m = state.portfolio.siteMeta;
  tabBody.innerHTML = `
    <form id="site-meta-form" class="card">
      <div class="grid-2">
        <label><span>Brand wordmark</span><input name="brand" value="${escapeHtml(m.brand)}" /></label>
        <label><span>Full name</span><input name="fullName" value="${escapeHtml(m.fullName)}" /></label>
        <label><span>Role</span><input name="role" value="${escapeHtml(m.role)}" /></label>
        <label><span>Location caption</span><input name="locationBadge" value="${escapeHtml(m.locationBadge)}" /></label>
        <label><span>Email</span><input name="email" value="${escapeHtml(m.email)}" /></label>
        <label><span>Tagline</span><input name="tagline" value="${escapeHtml(m.tagline)}" /></label>
        <label><span>GitHub URL</span><input name="githubUrl" value="${escapeHtml(m.githubUrl)}" /></label>
        <label><span>LinkedIn URL</span><input name="linkedinUrl" value="${escapeHtml(m.linkedinUrl)}" /></label>
        <label><span>CV link (navbar)</span><input name="cvNavHref" value="${escapeHtml(m.cvNavHref)}" /></label>
        <label><span>CV link (footer)</span><input name="cvFooterHref" value="${escapeHtml(m.cvFooterHref)}" /></label>
      </div>
      <div style="margin-top:14px">
        <label><span>Portrait image URL (upload in Media Library to get a MinIO URL)</span>
          <input name="portraitUrl" value="${escapeHtml(m.portraitUrl)}" />
        </label>
      </div>
      <div class="grid-2" style="margin-top:14px">
        <label><span>Year label</span><input name="yearLabel" value="${escapeHtml(m.yearLabel)}" /></label>
        <label><span>Copyright</span><input name="copyright" value="${escapeHtml(m.copyright)}" /></label>
      </div>
      <div class="actions">
        <button type="submit" class="btn btn-primary">Save site info</button>
      </div>
    </form>
  `;

  document.getElementById('site-meta-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    await api('/api/admin/site-meta', { method: 'PUT', body: JSON.stringify(body) });
    await loadData();
    showToast('Site info saved');
  });
}

function renderProjectsTab() {
  tabTitle.textContent = 'Projects';
  const cards = state.portfolio.flagshipProjects
    .map(
      (p) => `
      <form class="card project-form" data-id="${escapeHtml(p.id)}">
        <div class="grid-2">
          <label><span>Title</span><input name="title" value="${escapeHtml(p.title)}" /></label>
          <label><span>Domain label</span><input name="domainLabel" value="${escapeHtml(p.domainLabel)}" /></label>
          <label><span>Category</span>
            <select name="category">
              <option value="cloud" ${p.category === 'cloud' ? 'selected' : ''}>Cloud &amp; IaC</option>
              <option value="enterprise" ${p.category === 'enterprise' ? 'selected' : ''}>Enterprise &amp; API</option>
              <option value="system" ${p.category === 'system' ? 'selected' : ''}>System Design</option>
            </select>
          </label>
          <label><span>Tags (comma-separated)</span><input name="tags" value="${escapeHtml((p.tags || []).join(', '))}" /></label>
          <label><span>CTA label</span><input name="ctaLabel" value="${escapeHtml(p.ctaLabel)}" /></label>
          <label><span>CTA link</span><input name="ctaHref" value="${escapeHtml(p.ctaHref)}" /></label>
        </div>
        <div style="margin-top:14px">
          <label><span>Custom image URL (optional, overrides SVG diagram)</span>
            <input name="imageUrl" value="${escapeHtml(p.imageUrl)}" placeholder="http://localhost:8080/media/..." />
          </label>
        </div>
        <div style="margin-top:14px">
          <label><span>Description</span><textarea name="description">${escapeHtml(p.description)}</textarea></label>
        </div>
        <input type="hidden" name="diagramKey" value="${escapeHtml(p.diagramKey)}" />
        <input type="hidden" name="diagramBgClass" value="${escapeHtml(p.diagramBgClass)}" />
        <input type="hidden" name="accentTextClass" value="${escapeHtml(p.accentTextClass)}" />
        <input type="hidden" name="external" value="${p.external ? '1' : '0'}" />
        <input type="hidden" name="sortOrder" value="${escapeHtml(p.sortOrder)}" />
        <div class="actions">
          <button type="submit" class="btn btn-primary">Save project</button>
        </div>
      </form>`,
    )
    .join('');

  tabBody.innerHTML = cards;

  tabBody.querySelectorAll('.project-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = form.dataset.id;
      const fd = Object.fromEntries(new FormData(form).entries());
      const body = {
        ...fd,
        tags: fd.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        external: fd.external === '1',
        sortOrder: Number(fd.sortOrder || 0),
      };
      await api(`/api/admin/projects/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify(body),
      });
      await loadData();
      showToast('Project saved');
    });
  });
}

function renderCompetitionsTab() {
  tabTitle.textContent = 'Competitions';
  tabBody.innerHTML = state.portfolio.featuredCompetitions
    .map((c) => {
      const imgs = c.slideImages || ['', '', ''];
      const caps = c.captions || ['', '', ''];
      return `
        <form class="card comp-form" data-id="${escapeHtml(c.id)}">
          <div class="grid-2">
            <label><span>Title</span><input name="title" value="${escapeHtml(c.title)}" /></label>
            <label><span>Award / badge</span><input name="badge" value="${escapeHtml(c.badge)}" /></label>
          </div>
          <div style="margin-top:14px">
            <label><span>Description</span><textarea name="description">${escapeHtml(c.description)}</textarea></label>
          </div>
          <div class="grid-3" style="margin-top:14px">
            <label><span>Slide 1 caption</span><input name="cap0" value="${escapeHtml(caps[0] || '')}" /></label>
            <label><span>Slide 2 caption</span><input name="cap1" value="${escapeHtml(caps[1] || '')}" /></label>
            <label><span>Slide 3 caption</span><input name="cap2" value="${escapeHtml(caps[2] || '')}" /></label>
            <label><span>Slide 1 image URL (optional)</span><input name="img0" value="${escapeHtml(imgs[0] || '')}" placeholder="MinIO URL" /></label>
            <label><span>Slide 2 image URL (optional)</span><input name="img1" value="${escapeHtml(imgs[1] || '')}" placeholder="MinIO URL" /></label>
            <label><span>Slide 3 image URL (optional)</span><input name="img2" value="${escapeHtml(imgs[2] || '')}" placeholder="MinIO URL" /></label>
          </div>
          <input type="hidden" name="sortOrder" value="${escapeHtml(c.sortOrder)}" />
          <div class="actions">
            <button type="submit" class="btn btn-primary">Save competition</button>
          </div>
        </form>
      `;
    })
    .join('');

  tabBody.querySelectorAll('.comp-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = form.dataset.id;
      const fd = Object.fromEntries(new FormData(form).entries());
      const body = {
        title: fd.title,
        badge: fd.badge,
        description: fd.description,
        captions: [fd.cap0, fd.cap1, fd.cap2],
        slideImages: [fd.img0, fd.img1, fd.img2],
        sortOrder: Number(fd.sortOrder || 0),
      };
      await api(`/api/admin/featured-competitions/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify(body),
      });
      await loadData();
      showToast('Competition saved');
    });
  });
}

function renderExperienceTab() {
  tabTitle.textContent = 'Experience & toolkit';
  const exp = state.portfolio.experienceCompany;
  const toolkitHtml = state.portfolio.toolkitCategories
    .map(
      (tk) => `
      <form class="card toolkit-form" data-id="${tk.id}">
        <label><span>Category title</span><input name="title" value="${escapeHtml(tk.title)}" /></label>
        <div style="margin-top:12px">
          <label><span>Skills / items</span><textarea name="items">${escapeHtml(tk.items)}</textarea></label>
        </div>
        <input type="hidden" name="sortOrder" value="${tk.sortOrder}" />
        <div class="actions">
          <button type="submit" class="btn btn-primary">Save category</button>
        </div>
      </form>`,
    )
    .join('');

  const rolesHtml = exp.roles
    .map(
      (r) => `
      <form class="card role-form" data-id="${r.id}">
        <label><span>Role title</span><input name="title" value="${escapeHtml(r.title)}" /></label>
        <div style="margin-top:12px">
          <label><span>Description</span><textarea name="description">${escapeHtml(r.description)}</textarea></label>
        </div>
        <input type="hidden" name="sortOrder" value="${r.sortOrder}" />
        <div class="actions">
          <button type="submit" class="btn btn-primary">Save role</button>
        </div>
      </form>`,
    )
    .join('');

  tabBody.innerHTML = `
    <form id="exp-meta-form" class="card">
      <div class="grid-2">
        <label><span>Organization</span><input name="organization" value="${escapeHtml(exp.organization)}" /></label>
        <label><span>Period</span><input name="period" value="${escapeHtml(exp.period)}" /></label>
      </div>
      <div class="actions">
        <button type="submit" class="btn btn-primary">Save organization</button>
      </div>
    </form>
    ${rolesHtml}
    <h2 style="margin: 24px 0 12px; font-size: 1.1rem">Technical toolkit</h2>
    ${toolkitHtml}
  `;

  document.getElementById('exp-meta-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    await api('/api/admin/experience-meta', { method: 'PUT', body: JSON.stringify(body) });
    await loadData();
    showToast('Organization saved');
  });

  tabBody.querySelectorAll('.role-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(form).entries());
      await api(`/api/admin/roles/${form.dataset.id}`, { method: 'PUT', body: JSON.stringify(body) });
      await loadData();
      showToast('Role saved');
    });
  });

  tabBody.querySelectorAll('.toolkit-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(form).entries());
      await api(`/api/admin/toolkit/${form.dataset.id}`, { method: 'PUT', body: JSON.stringify(body) });
      await loadData();
      showToast('Toolkit category saved');
    });
  });
}

function renderMediaTab() {
  tabTitle.textContent = 'Media library (MinIO)';
  const itemsHtml = state.media.length
    ? state.media
        .map((item) => {
          const isImage = /\.(jpe?g|png|webp|gif|svg)$/i.test(item.key);
          const sizeKb = (Number(item.size || 0) / 1024).toFixed(1);
          return `
            <div class="media-item">
              ${
                isImage
                  ? `<img class="media-thumb" src="${escapeHtml(item.url)}" alt="${escapeHtml(item.key)}" />`
                  : `<div class="media-thumb">Document (${sizeKb} KB)</div>`
              }
              <div class="media-meta">
                <div class="media-name">${escapeHtml(item.key)}</div>
                <div class="muted">${sizeKb} KB</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <button type="button" class="btn btn-ghost copy-url-btn" data-url="${escapeHtml(item.url)}">Copy URL</button>
                  <button type="button" class="btn btn-danger delete-media-btn" data-key="${escapeHtml(item.key)}">Delete</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('')
    : '<p class="muted">No files uploaded to MinIO yet.</p>';

  tabBody.innerHTML = `
    <form id="upload-form" class="card">
      <h2 style="font-size:1.05rem;margin-bottom:8px">Upload image or CV PDF to MinIO</h2>
      <p class="muted" style="margin-bottom:14px">Accepted: JPEG, PNG, WebP, GIF, SVG, PDF (max 20 MB).</p>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <input type="file" name="file" required accept="image/*,.pdf" />
        <button type="submit" class="btn btn-primary">Upload to MinIO</button>
      </div>
    </form>
    <div class="media-grid">${itemsHtml}</div>
  `;

  document.getElementById('upload-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    await api('/api/admin/media', { method: 'POST', body: formData });
    await loadData();
    renderMediaTab();
    showToast('Uploaded to MinIO');
  });

  tabBody.querySelectorAll('.copy-url-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(btn.dataset.url);
      showToast('URL copied');
    });
  });

  tabBody.querySelectorAll('.delete-media-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(`Delete "${btn.dataset.key}" from MinIO?`)) return;
      await api(`/api/admin/media/${encodeURIComponent(btn.dataset.key)}`, { method: 'DELETE' });
      await loadData();
      renderMediaTab();
      showToast('Deleted');
    });
  });
}

async function renderCurrentTab() {
  if (state.tab === 'site') return renderSiteTab();
  if (state.tab === 'projects') return renderProjectsTab();
  if (state.tab === 'competitions') return renderCompetitionsTab();
  if (state.tab === 'experience') return renderExperienceTab();
  if (state.tab === 'media') {
    const res = await api('/api/admin/media');
    state.media = res.items || [];
    return renderMediaTab();
  }
}

document.getElementById('sidebar-nav').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-tab]');
  if (!btn) return;
  state.tab = btn.dataset.tab;
  document.querySelectorAll('#sidebar-nav button').forEach((b) => {
    b.classList.toggle('active', b === btn);
  });
  await renderCurrentTab();
});

document.getElementById('logout-btn').addEventListener('click', logout);

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('login-error');
  errEl.hidden = true;
  try {
    const data = await api('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: document.getElementById('login-email').value.trim(),
        password: document.getElementById('login-password').value,
      }),
    });
    state.token = data.token;
    localStorage.setItem(TOKEN_KEY, state.token);
    await enterApp();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.hidden = false;
  }
});

async function enterApp() {
  loginView.hidden = true;
  appView.hidden = false;
  await loadData();
  await renderCurrentTab();
}

if (state.token) {
  api('/api/auth/me')
    .then(enterApp)
    .catch(logout);
}
