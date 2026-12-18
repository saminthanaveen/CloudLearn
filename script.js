(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('cloudlearn-theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('cloudlearn-theme', next);
  });

  const navButton = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navButton?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navButton.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open'); navButton?.setAttribute('aria-expanded', 'false');
  }));

  const topButton = document.getElementById('backToTop');
  const updateTop = () => topButton?.classList.toggle('visible', window.scrollY > 350);
  window.addEventListener('scroll', updateTop, { passive: true }); updateTop();
  topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const year = document.getElementById('currentYear'); if (year) year.textContent = new Date().getFullYear();

  // AWS services search, category filters, and detail dialog.
  const search = document.getElementById('serviceSearch');
  const cards = [...document.querySelectorAll('.service-card')];
  const empty = document.getElementById('servicesEmptyState');
  let category = 'all';
  const filterCards = () => {
    const term = (search?.value || '').trim().toLowerCase(); let shown = 0;
    cards.forEach(card => {
      const matches = (category === 'all' || card.dataset.category === category) && card.textContent.toLowerCase().includes(term);
      card.hidden = !matches; if (matches) shown++;
    });
    if (empty) empty.style.display = shown ? 'none' : 'block';
  };
  search?.addEventListener('input', filterCards);
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('active', item === button)); filterCards();
  }));

  const serviceInfo = {
    ec2: ['Amazon EC2 – Virtual Servers', 'Compute', 'Run virtual servers in the AWS cloud and choose the capacity, operating system, and networking configuration your application needs.', ['Host websites and application backends', 'Run development and testing environments', 'Scale compute capacity for changing workloads'], 'Learn about instance types, AMIs, EBS volumes, security groups, and Auto Scaling.', 'Start with a small instance and understand pricing before launching resources.'],
    s3: ['Amazon S3 – Cloud Storage', 'Storage', 'Store and retrieve files as objects in scalable cloud storage.', ['Host static website files', 'Store backups, images, and documents', 'Keep application logs and data exports'], 'Learn about buckets, objects, storage classes, versioning, and bucket policies.', 'Keep buckets private unless public access is specifically required.'],
    iam: ['AWS IAM – Identity & Access Management', 'Security', 'Manage access to AWS services and resources through users, groups, roles, and policies.', ['Give team members controlled access', 'Allow applications to assume roles', 'Apply least-privilege permissions'], 'Learn about policies, roles, MFA, and the principle of least privilege.', 'Avoid using root credentials for everyday work.'],
    rds: ['Amazon RDS – Relational Database', 'Database', 'Run managed relational databases without handling many routine database administration tasks yourself.', ['Store structured application data', 'Run MySQL or PostgreSQL databases', 'Configure backups and high availability'], 'Learn about DB instances, engines, backups, and Multi-AZ deployments.', 'Choose database size and backup settings according to your needs.'],
    vpc: ['Amazon VPC – Virtual Private Cloud', 'Networking', 'Create a logically isolated network for AWS resources and control addressing, routing, and network access.', ['Separate public and private resources', 'Control traffic with security groups', 'Connect cloud networks securely'], 'Learn about CIDR blocks, subnets, route tables, gateways, and network ACLs.', 'Plan IP ranges before creating subnets.'],
    lambda: ['AWS Lambda – Serverless Computing', 'Serverless', 'Run code in response to events without managing servers.', ['Build event-driven application backends', 'Process files uploaded to S3', 'Connect API Gateway requests to functions'], 'Learn about functions, triggers, execution roles, timeouts, and logs.', 'Monitor execution and configure permissions carefully.']
  };
  const modal = document.getElementById('serviceModal');
  const closeModal = () => { modal?.classList.remove('open'); modal?.setAttribute('aria-hidden', 'true'); };
  document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
    const info = serviceInfo[button.dataset.service]; if (!info || !modal) return;
    document.getElementById('modalTitle').textContent = info[0];
    document.getElementById('modalSubtitle').textContent = info[1];
    document.getElementById('modalOverview').textContent = info[2];
    const list = document.getElementById('modalUseCases'); list.innerHTML = '';
    info[3].forEach(item => { const li = document.createElement('li'); li.textContent = item; list.appendChild(li); });
    document.getElementById('modalConcepts').textContent = info[4];
    document.getElementById('modalTip').textContent = info[5];
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  }));
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  // Contact form: client-side validation only; no message is sent to a server.
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valid = true;
    contactForm.querySelectorAll('.error-text').forEach(el => el.textContent = '');
    const showError = (field, text) => { const error = field.closest('.form-group')?.querySelector('.error-text'); if (error) error.textContent = text; valid = false; };
    if (!name?.value.trim() || name.value.trim().length < 2) showError(name, 'Please enter your full name (at least 2 characters).');
    if (!email?.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) showError(email, 'Please enter a valid email address.');
    if (!document.getElementById('subject')?.value.trim() || document.getElementById('subject').value.trim().length < 3) showError(document.getElementById('subject'), 'Please enter a subject (at least 3 characters).');
    if (!message?.value.trim() || message.value.trim().length < 10) showError(message, 'Please enter a message (at least 10 characters).');
    if (valid) { const success = document.getElementById('formSuccess'); if (success) success.classList.add('show'); contactForm.reset(); }
  });

  // Display internship progress values from each data-progress attribute.
  document.querySelectorAll('.progress-item').forEach(item => {
    const fill = item.querySelector('.progress-fill');
    const value = Math.max(0, Math.min(100, Number(fill?.dataset.progress || 0)));
    if (fill) fill.style.width = value + '%';
  });
})();
