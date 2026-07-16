(function(){
  "use strict";

  /* =====================================================
     Config — sesuaikan dengan data undangan sebenarnya
     ===================================================== */
  var CONFIG = {
    eventDate: new Date("2026-11-14T08:00:00+07:00"),
    coupleShort: "Ahmad & Rahmi",
    whatsappNumber: "6282199102666",
    ics: {
      title: "Pernikahan Ahmad & Nur Rahmi Rahmat",
      start: "20261114T010000Z",
      end: "20261114T070000Z",
      location: "Hotel Mulia, Jakarta Selatan",
      description: "Akad Nikah & Resepsi Pernikahan Ahmad Soebarkah Dewantara & Nur Rahmi Rahmat"
    }
  };

  /* =====================================================
     Guest name from ?to=
     ===================================================== */
  function initGuestName(){
    var params = new URLSearchParams(window.location.search);
    var to = params.get("to");
    var el = document.getElementById("guestName");
    if (to && el) {
      el.textContent = to;
    }
  }

  /* =====================================================
     Cover open
     ===================================================== */
  function initCover(){
    var cover = document.getElementById("cover");
    var btn = document.getElementById("openInvite");
    var bottomnav = document.getElementById("bottomnav");

    if (window.location.hash) {
      window.scrollTo(0, 0);
    }
    document.body.classList.add("no-scroll");

    btn.addEventListener("click", function(){
      cover.classList.add("is-open");
      document.body.classList.remove("no-scroll");
      bottomnav.classList.add("is-visible");
    });
  }

  /* =====================================================
     Countdown
     ===================================================== */
  function initCountdown(){
    var daysEl = document.getElementById("cd-days");
    var hoursEl = document.getElementById("cd-hours");
    var minsEl = document.getElementById("cd-mins");
    var secsEl = document.getElementById("cd-secs");

    function pad(n){ return String(n).padStart(2, "0"); }

    function tick(){
      var now = new Date();
      var diff = CONFIG.eventDate - now;

      if (diff <= 0){
        daysEl.textContent = hoursEl.textContent = minsEl.textContent = secsEl.textContent = "00";
        clearInterval(timer);
        return;
      }

      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      var mins = Math.floor((diff / (1000 * 60)) % 60);
      var secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
    }

    tick();
    var timer = setInterval(tick, 1000);
  }

  /* =====================================================
     Reveal on scroll
     ===================================================== */
  function initReveal(){
    var items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)){
      items.forEach(function(el){ el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach(function(el){ observer.observe(el); });
  }

  /* =====================================================
     Bottom nav scrollspy
     ===================================================== */
  function initScrollspy(){
    var navLinks = document.querySelectorAll("[data-nav]");
    var sections = Array.prototype.map.call(navLinks, function(link){
      return document.querySelector(link.getAttribute("href"));
    }).filter(Boolean);

    if (!("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        var id = entry.target.getAttribute("id");
        var link = document.querySelector('[data-nav][href="#' + id + '"]');
        if (!link) return;
        if (entry.isIntersecting){
          navLinks.forEach(function(l){ l.classList.remove("is-active"); });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -45% 0px" });

    sections.forEach(function(sec){ observer.observe(sec); });
  }

  /* =====================================================
     Add to calendar (.ics)
     ===================================================== */
  function initCalendar(){
    var btn = document.getElementById("addCalendar");
    btn.addEventListener("click", function(){
      var ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        "SUMMARY:" + CONFIG.ics.title,
        "DTSTART:" + CONFIG.ics.start,
        "DTEND:" + CONFIG.ics.end,
        "LOCATION:" + CONFIG.ics.location,
        "DESCRIPTION:" + CONFIG.ics.description,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "undangan-arya-kirana.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* =====================================================
     Gallery lightbox
     ===================================================== */
  function initLightbox(){
    var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
    var lightbox = document.getElementById("lightbox");
    var imgEl = document.getElementById("lightboxImg");
    var closeBtn = document.getElementById("lightboxClose");
    var prevBtn = document.getElementById("lightboxPrev");
    var nextBtn = document.getElementById("lightboxNext");
    var current = 0;

    function show(index){
      current = (index + items.length) % items.length;
      var src = items[current].getAttribute("data-full");
      imgEl.style.backgroundImage = "url('" + src + "')";
    }

    function open(index){
      show(index);
      lightbox.classList.add("is-open");
      document.body.classList.add("no-scroll");
    }

    function close(){
      lightbox.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
    }

    items.forEach(function(item, index){
      item.addEventListener("click", function(){ open(index); });
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", function(){ show(current - 1); });
    nextBtn.addEventListener("click", function(){ show(current + 1); });

    lightbox.addEventListener("click", function(e){
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function(e){
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* =====================================================
     RSVP form
     ===================================================== */
  function initRsvp(){
    var form = document.getElementById("rsvpForm");
    var note = document.getElementById("rsvpNote");

    form.addEventListener("submit", function(e){
      e.preventDefault();

      var name = document.getElementById("rsvpName").value.trim();
      var attend = document.getElementById("rsvpAttend").value;
      var guests = document.getElementById("rsvpGuests").value;
      var message = document.getElementById("rsvpMessage").value.trim();

      if (!name || !attend){
        note.textContent = "Mohon lengkapi nama dan konfirmasi kehadiran.";
        note.classList.remove("is-success");
        return;
      }

      note.textContent = "Terima kasih, " + name + ". Konfirmasi Anda telah kami terima.";
      note.classList.add("is-success");

      var text = "Halo, saya ingin konfirmasi kehadiran:\n" +
        "Nama: " + name + "\n" +
        "Kehadiran: " + attend + "\n" +
        "Jumlah Tamu: " + guests + "\n" +
        (message ? "Ucapan: " + message : "");

      var waUrl = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text);
      window.open(waUrl, "_blank", "noopener");

      form.reset();
    });
  }

  /* =====================================================
     Copy bank account number
     ===================================================== */
  function initCopy(){
    var btn = document.getElementById("copyNumber");
    var numberEl = document.getElementById("giftNumber");
    var toast = document.getElementById("toast");
    var toastTimer;

    function showToast(text){
      toast.textContent = text;
      toast.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function(){
        toast.classList.remove("is-visible");
      }, 2200);
    }

    btn.addEventListener("click", function(){
      var value = numberEl.textContent.trim();

      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(value).then(function(){
          showToast("Nomor rekening disalin");
        }).catch(function(){
          showToast("Gagal menyalin, salin manual: " + value);
        });
      } else {
        showToast("Nomor rekening: " + value);
      }
    });
  }

  /* =====================================================
     Init
     ===================================================== */
  document.addEventListener("DOMContentLoaded", function(){
    initGuestName();
    initCover();
    initCountdown();
    initReveal();
    initScrollspy();
    initCalendar();
    initLightbox();
    initRsvp();
    initCopy();
  });
})();
