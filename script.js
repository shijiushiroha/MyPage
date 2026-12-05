/**
 * 个人主页的少量交互，只做三件事：
 * 1. 深色 / 浅色模式切换，并把选择记在 localStorage 里
 * 2. 页脚年份自动更新
 * 3. 跟随系统主题变化（仅在你没有手动选过时）
 *
 * 刻意没有做滚动淡入之类的动画：内容应该始终可见，
 * 不依赖脚本执行顺序，也不影响打印和无障碍。
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "theme";
  var toggle = document.getElementById("themeToggle");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  // 当前是否深色：优先看手动设置，否则看系统偏好
  function isDarkNow() {
    var forced = root.dataset.theme;
    if (forced === "dark") return true;
    if (forced === "light") return false;
    return media.matches;
  }

  function syncToggle() {
    if (!toggle) return;
    var dark = isDarkNow();
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    toggle.setAttribute("aria-label", dark ? "切换浅色模式" : "切换深色模式");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = isDarkNow() ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        // 隐私模式下无法持久化时，至少本次会话内切换仍然有效
      }
      syncToggle();
    });
  }

  var onSystemThemeChange = function () {
    if (!root.dataset.theme) syncToggle();
  };

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", onSystemThemeChange);
  } else if (typeof media.addListener === "function") {
    media.addListener(onSystemThemeChange);
  }

  syncToggle();

  // 页脚年份
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
