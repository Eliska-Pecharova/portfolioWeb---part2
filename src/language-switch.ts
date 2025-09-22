/**
 * LANGUAGE SWITCH
 */
window.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  const isEnglishPage = currentPath.includes("-en");
  const preferredLang = localStorage.getItem("preferredLanguage");

  // Redirect only if necessary based on stored language preference
  if (preferredLang === "en" && !isEnglishPage) {
    // If user prefers English but is on Czech page, redirect to English version
    window.location.href = currentPath.replace(".html", "-en.html");
  }

  if (preferredLang === "cs" && isEnglishPage) {
    // If user prefers Czech but is on English page, redirect to Czech version
    window.location.href = currentPath.replace("-en", "");
  }

  // After DOM is loaded, attach click event to the language icon
  const languageIcon = document.getElementById("language-icon");

  if (languageIcon) {
    languageIcon.addEventListener("click", () => {
      // Toggle language preference based on current page
      const newLang = isEnglishPage ? "cs" : "en";
      localStorage.setItem("preferredLanguage", newLang);

      // Build new path based on selected language
      const newPath = isEnglishPage
        ? currentPath.replace("-en", "") // Switch to Czech
        : currentPath.replace(".html", "-en.html"); // Switch to English

      // Redirect to the new language version
      window.location.href = newPath;
    });
  } else {
    // Warn if the language icon is missing from the page
    console.warn("Language icon not found on this page.");
  }
});
