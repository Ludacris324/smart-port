// 1. تعريف العناصر الأساسية
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const loginBtn = document.querySelector(".login-btn");
const toast = document.getElementById("welcome-msg");

// 2. تشغيل القائمة الجانبية (Sidebar)
if (menuBtn && sidebar) {
  menuBtn.onclick = function (e) {
    e.stopPropagation(); // يمنع تضارب الأوامر
    sidebar.classList.toggle("active");
    console.log("المنيو اشتغلت يا عم!");
  };

  // قفل المنيو عند الضغط في أي مكان خارجها
  document.onclick = function (e) {
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove("active");
    }
  };
}

// 3. رسالة تسجيل الدخول (Toast)
if (loginBtn) {
  loginBtn.onclick = function () {
    if (toast) {
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);
    } else {
      alert("تم تسجيل دخولك بنجاح! ⚓");
    }
  };
}
