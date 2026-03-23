(async () => {
  const SUPABASE_URL  = 'https://fhycrdnrbekttjpzepwy.supabase.co';
  const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZoeWNyZG5yYmVrdHRqcHplcHd5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0MjM4MzgsImV4cCI6MjA4ODk5OTgzOH0.6zPI0zIaLdHC3_qig7_JSw4JxxEa8TaRtVPgXJ74EI0';
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

  const { data: { user } } = await db.auth.getUser();
  const nav = document.querySelector('.nav-links');
  if (!nav) return;

  if (user) {
    // Remove Login and Sign Up links
    nav.querySelectorAll('a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === 'login.html' || href === 'signup.html') {
        a.closest('li').remove();
      }
    });

    // Add My Orders before the last item (Checkout)
    const myOrdersLi = document.createElement('li');
    myOrdersLi.innerHTML = '<a href="my-orders.html">My Orders</a>';
    nav.insertBefore(myOrdersLi, nav.lastElementChild);

    // Add Logout button as last item
    const logoutLi = document.createElement('li');
    logoutLi.innerHTML = '<a href="#" id="logoutBtn">Logout</a>';
    nav.appendChild(logoutLi);

    document.getElementById('logoutBtn').addEventListener('click', async (e) => {
      e.preventDefault();
      await db.auth.signOut();
      window.location.reload();
    });

  }
})();
