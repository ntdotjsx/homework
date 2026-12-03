// ==========================================================================
// register.js
// ตัวอย่าง JavaScript พื้นฐานขนาดเล็กสำหรับเตรียมสอนในคาบถัดไป
// 1) ปุ่มแสดง/ซ่อนรหัสผ่าน (Toggle Password)
// 2) ดัก event submit เพื่ออ่านค่าฟอร์มและแสดงผลโดยไม่ reload หน้า
// ==========================================================================

const registerForm = document.getElementById("registerForm");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const formResult = document.getElementById("formResult");
const formResultText = document.getElementById("formResultText");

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

// 2. รับค่าเมื่อกดปุ่มสมัครสมาชิก
registerForm.addEventListener("submit", (event) => {
  // ป้องกันเบราว์เซอร์รีเฟรชหน้าเว็บ
  event.preventDefault();

  const formData = new FormData(registerForm);
  const role = formData.get("accountRole");
  const fname = formData.get("fname").trim();
  const lname = formData.get("lname").trim();
  const email = formData.get("email").trim();

  const roleLabel = role === "streamer" ? "สตรีมเมอร์" : "ผู้สนับสนุน";

  formResultText.textContent = `ยินดีต้อนรับคุณ ${fname} ${lname} (${roleLabel}) • อีเมล: ${email}`;
  formResult.hidden = false;
});
