(() => {
  const ADMIN_SESSION_KEY = "oceanCollection.adminSession.v1";
  const ADMIN_SESSION_USER_KEY = "oceanCollection.adminSession.userId.v1";

  // Two admins can login (on different browsers/devices) at the same time.
  // Admin account 1 (requested):
  const ADMIN_1_USER_ID = "adminproduct@gmail.com";
  const ADMIN_PASSWORD = "12345678";

  // Admin account 2 (change if you want a different second admin):
  const ADMIN_2_USER_ID = "admin2@gmail.com";

  function isLoggedIn() {
    return localStorage.getItem(ADMIN_SESSION_KEY) === "true";
  }

  function getLoggedInUserId() {
    return localStorage.getItem(ADMIN_SESSION_USER_KEY) || "";
  }

  function requireAdmin() {
    if (!isLoggedIn()) {
      window.location.href = "admin-login.html";
      return false;
    }
    return true;
  }

  function login(userId, password) {
    const u = String(userId || "").trim().toLowerCase();
    const p = String(password || "");
    const ok =
      (u === ADMIN_1_USER_ID && p === ADMIN_PASSWORD) ||
      (u === ADMIN_2_USER_ID && p === ADMIN_PASSWORD);
    if (ok) {
      localStorage.setItem(ADMIN_SESSION_KEY, "true");
      localStorage.setItem(ADMIN_SESSION_USER_KEY, u);
    }
    return ok;
  }

  function logout() {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    localStorage.removeItem(ADMIN_SESSION_USER_KEY);
  }

  window.AdminAuth = {
    ADMIN_SESSION_KEY,
    ADMIN_SESSION_USER_KEY,
    ADMIN_1_USER_ID,
    ADMIN_2_USER_ID,
    isLoggedIn,
    getLoggedInUserId,
    requireAdmin,
    login,
    logout,
  };
})();

