// ==========================================================================
// register.js
// ตัวอย่าง JavaScript พื้นฐานขนาดเล็กสำหรับเตรียมสอนในคาบถัดไป
// 1) ปุ่มแสดง/ซ่อนรหัสผ่าน (Toggle Password)
// 2) ปุ่มสลับโหมดสว่าง / โหมดมืดด้านขวาบน
// 3) ดัก event submit เพื่ออ่านค่าฟอร์มและแสดงผลโดยไม่ reload หน้า
// ==========================================================================

const registerForm = document.getElementById("registerForm");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const formResult = document.getElementById("formResult");
const formResultText = document.getElementById("formResultText");

const lightModeBtn = document.getElementById("lightModeBtn");
const darkModeBtn = document.getElementById("darkModeBtn");

// 1. สลับการแสดง / ซ่อนรหัสผ่าน
togglePasswordBtn.addEventListener("click", () => {
  const isPasswordHidden = passwordInput.type === "password";

  passwordInput.type = isPasswordHidden ? "text" : "password";
  togglePasswordBtn.classList.toggle("is-visible", isPasswordHidden);
  togglePasswordBtn.setAttribute("aria-pressed", String(isPasswordHidden));
  togglePasswordBtn.setAttribute(
    "aria-label",
    isPasswordHidden ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"
  );
});

// 2. สลับโหมดสว่าง / โหมดมืด (Light / Dark Theme)
function setTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  const isLight = themeName === "light";

  lightModeBtn.classList.toggle("is-active", isLight);
  lightModeBtn.setAttribute("aria-pressed", String(isLight));

  darkModeBtn.classList.toggle("is-active", !isLight);
  darkModeBtn.setAttribute("aria-pressed", String(!isLight));
}

lightModeBtn.addEventListener("click", () => setTheme("light"));
darkModeBtn.addEventListener("click", () => setTheme("dark"));

// 3. รับค่าเมื่อกดปุ่ม "ไปกันต่อ"
registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(registerForm);
  const role = formData.get("accountRole");
  const shopHandle = formData.get("shopHandle").trim();
  const fname = formData.get("fname").trim();
  const lname = formData.get("lname").trim();
  const email = formData.get("email").trim();

  const roleLabel = role === "buyer" ? "ผู้ซื้อ" : "ผู้ขาย";
  const urlText = shopHandle ? ` • ลิงก์: ntdotjsx.app/${shopHandle}` : "";

  formResultText.textContent = `ยินดีต้อนรับคุณ ${fname} ${lname} (${roleLabel})${urlText} • อีเมล: ${email}`;
  formResult.hidden = false;
});
