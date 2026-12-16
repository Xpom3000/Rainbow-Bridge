(function () {
        "use strict";
        document.documentElement.classList.add("js");

        var reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        );

        /* --- Появление блоков и рисование SVG-иконок --- */
        var revealItems = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window) {
          var observer = new IntersectionObserver(
            function (entries, obs) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
          );
          revealItems.forEach(function (el) {
            observer.observe(el);
          });
        } else {
          revealItems.forEach(function (el) {
            el.classList.add("is-visible");
          });
        }

        /* --- Простая форма обратной связи (без бэкенда) --- */
        var form = document.getElementById("callback-form");
        var note = document.getElementById("form-note");
        if (form && note) {
          form.addEventListener("submit", function (event) {
            event.preventDefault();
            /* Здесь можно добавить отправку данных на сервер или в CRM */
            note.classList.add("is-shown");
            form.reset();
          });
        }
      })();
