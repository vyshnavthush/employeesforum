// Orders page: search, category filter and table.
const ordersTbody = document.getElementById("orders-tbody");
const ordersEmpty = document.getElementById("orders-empty");
const ordersCount = document.getElementById("orders-count");
const searchInput = document.getElementById("order-search");
const filterTabs = document.querySelectorAll(".filter-tab");

let activeFilter = "All";

function renderOrders() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = newestFirst(ordersData).filter(order => {
    const matchesCategory = activeFilter === "All" || order.category === activeFilter;
    const text = [order.orderNo, order.title, order.category, order.date].join(" ").toLowerCase();
    return matchesCategory && text.includes(query);
  });

  ordersCount.textContent = `Showing ${filtered.length} of ${ordersData.length} orders`;
  ordersEmpty.classList.toggle("hidden", filtered.length > 0);

  ordersTbody.innerHTML = filtered.map(order => `
    <tr class="hover:bg-slate-50 transition-colors">
      <th scope="row" class="px-6 py-4 text-sm font-semibold text-kfb-navy whitespace-nowrap">${order.orderNo}</th>
      <td class="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">${order.date}</td>
      <td class="px-6 py-4 text-sm whitespace-nowrap">
        <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">${order.category}</span>
      </td>
      <td class="px-6 py-4 text-sm text-slate-700 min-w-[18rem]">${order.title}</td>
      <td class="px-6 py-4 text-sm text-right whitespace-nowrap">${order.pdfUrl
        ? `<a href="${order.pdfUrl}" target="_blank" rel="noopener noreferrer" download class="inline-flex items-center px-3 py-1.5 rounded-lg bg-kfb-amber hover:bg-kfb-amberHover text-white text-xs font-semibold transition-colors">Download PDF<span class="sr-only">&nbsp;of ${order.orderNo}</span></a>`
        : `<span class="text-xs text-slate-600">No PDF</span>`}</td>
    </tr>`).join("");
}

filterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    activeFilter = tab.dataset.filter;
    filterTabs.forEach(t => {
      const active = t === tab;
      t.setAttribute("aria-pressed", String(active));
      ["active-tab", "bg-kfb-navy", "text-white"].forEach(c => t.classList.toggle(c, active));
      ["bg-slate-100", "text-kfb-navy", "hover:bg-slate-200"].forEach(c => t.classList.toggle(c, !active));
    });
    renderOrders();
  });
});

searchInput.addEventListener("input", renderOrders);
renderOrders();
