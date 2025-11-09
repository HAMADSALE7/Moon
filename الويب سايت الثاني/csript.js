// انتظر حتى يتم تحميل كل محتوى الصفحة
document.addEventListener("DOMContentLoaded", () => {

// 1. احصل على عنصر الفيديو من خلال الـ ID الخاص به
const video = document.getElementById("portfolio-video");

// 2. إعدادات المراقب (Observer)
const options = {
root: null, // يراقب بالنسبة لنافذة العرض (viewport)
rootMargin: "0px",
threshold: 0.5 // النسبة المئوية لظهور العنصر لتشغيل الكود (هنا 50%)
};

// 3. إنشاء المراقب (Observer)
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
// إذا كان الفيديو مرئيًا على الشاشة
if (entry.isIntersecting) {
// قم بإلغاء كتم الصوت
video.muted = false;
} else {
// إذا خرج الفيديو من الشاشة، قم بكتم الصوت
video.muted = true;
}
});
}, options);

// 4. اطلب من المراقب أن يبدأ في مراقبة الفيديو
observer.observe(video);

});