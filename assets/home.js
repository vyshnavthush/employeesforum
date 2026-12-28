// Old links such as index.html#orders now lead to their own pages.
const movedSections = { "#orders": "orders.html", "#tools": "tools.html", "#contact": "contact.html" };
if (movedSections[location.hash]) location.replace(movedSections[location.hash]);

// Latest releases: the three newest orders.
document.getElementById("latest-list").innerHTML = newestFirst(ordersData).slice(0, 3).map(order => {
  const date = parseOrderDate(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return `
    <li class="py-6 grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-8">
      <p class="font-semibold text-kfb-amberHover">${date}</p>
      <div class="md:col-span-3">
        <h3 class="text-lg sm:text-xl font-bold text-kfb-navy">${order.summary || order.title}</h3>
        <p class="mt-2 text-slate-700">${order.orderNo}, ${order.category}</p>
        ${order.pdfUrl ? `<p class="mt-3"><a href="${order.pdfUrl}" target="_blank" rel="noopener noreferrer" class="font-bold text-kfb-amberHover underline underline-offset-4 hover:text-kfb-navy">Open PDF<span class="sr-only">&nbsp;of ${order.orderNo}</span></a></p>` : ""}
      </div>
    </li>`;
}).join("");

// Image gallery
const galleryCredit = image => image.credit
  ? `<span class="block text-sm text-slate-600">Photo: <a class="underline" href="${image.creditUrl}">${image.credit}</a>, <a class="underline" href="${image.licenceUrl}">${image.licence}</a></span>`
  : "";

const galleryList = document.getElementById("gallery-list");
galleryList.innerHTML = galleryData.map((image, i) => `
  <li>
    <figure>
      <button type="button" class="gallery-open" data-index="${i}" aria-haspopup="dialog">
        <img src="${image.src}" width="${image.width}" height="${image.height}" alt="${image.alt}" loading="lazy">
      </button>
      <figcaption class="mt-3 font-semibold text-kfb-navy">${image.caption}${galleryCredit(image)}</figcaption>
    </figure>
  </li>`).join("");

const galleryDialog = document.getElementById("gallery-dialog");
let galleryIndex = 0;

function showGalleryImage(index) {
  galleryIndex = (index + galleryData.length) % galleryData.length;
  const image = galleryData[galleryIndex];
  document.getElementById("gallery-dialog-img").src = image.src;
  document.getElementById("gallery-dialog-caption").textContent = image.caption;
  document.getElementById("gallery-dialog-desc").textContent = image.alt;
}
function stepGallery(step) {
  showGalleryImage(galleryIndex + step);
  const image = galleryData[galleryIndex];
  announceInDialog(`Picture ${galleryIndex + 1} of ${galleryData.length}. ${image.caption}. ${image.alt}`);
}
// Content outside an open dialog is hidden from screen readers, so announce inside it.
const dialogStatus = document.createElement("div");
dialogStatus.className = "sr-only-live";
dialogStatus.setAttribute("role", "status");
galleryDialog.append(dialogStatus);
function announceInDialog(message) { dialogStatus.textContent = message; }

galleryList.addEventListener("click", event => {
  const button = event.target.closest(".gallery-open");
  if (!button) return;
  showGalleryImage(Number(button.dataset.index));
  dialogStatus.textContent = "";
  galleryDialog.showModal();
});
document.getElementById("gallery-prev").addEventListener("click", () => stepGallery(-1));
document.getElementById("gallery-next").addEventListener("click", () => stepGallery(1));
document.getElementById("gallery-close").addEventListener("click", () => galleryDialog.close());
galleryDialog.addEventListener("click", event => { if (event.target === galleryDialog) galleryDialog.close(); });
galleryDialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") stepGallery(-1);
  if (event.key === "ArrowRight") stepGallery(1);
});
