function sendOrder() {
  if (cart.length === 0) return alert(lang === "en" ? "Cart is empty!" : "سەلە یا ڤالایە!");
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const city = document.getElementById("custCity").value.trim();
  if (!name || !phone || !city) return alert(lang === "en" ? "Please fill in your details." : "هیڤییە زانیارییێن خۆ تژی بکە.");

  const msg = lang === "en"
    ? `Your order is pending, you have to wait.\n\nName: ${name}\nPhone: ${phone}\nAddress: ${city}`
    : `داخوازا تە ل هیڤییا پشتڕاستکرنێیە، هیڤییە چاڤەڕێ بە.\n\nناڤ: ${name}\nمۆبایل: ${phone}\nناڤونیشان: ${city}`;
  alert(msg);

  cart = [];
  document.getElementById("cartCount").textContent = "0";
  document.getElementById("custName").value = "";
  document.getElementById("custPhone").value = "";
  document.getElementById("custCity").value = "";
  closeCart();
}