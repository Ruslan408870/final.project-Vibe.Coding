// Интерактивность сайта VitaLife без сторонних библиотек
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
    primaryNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // Появление секций и запуск счётчиков при попадании в область просмотра
  const revealItems = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const end = Number(element.dataset.count);
      const suffix = element.dataset.suffix || "";
      const duration = 1100;
      const start = performance.now();
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        element.textContent = `${Math.round(end * eased).toLocaleString("ru-RU")}${suffix}`;
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
      observer.unobserve(element);
    });
  }, { threshold: 0.35 });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
  counters.forEach((counter) => counterObserver.observe(counter));

  // Подсветка текущего раздела в навигации
  const observedSections = [...document.querySelectorAll("main section[id]")];
  const activeSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  observedSections.forEach((section) => activeSectionObserver.observe(section));

  // Фильтр занятий оставляет выбранное направление ярким
  const scheduleFilter = document.querySelector("#schedule-filter");
  scheduleFilter.addEventListener("change", () => {
    document.querySelectorAll(".schedule-table td[data-type]").forEach((cell) => {
      cell.classList.toggle("is-filtered", scheduleFilter.value !== "all" && cell.dataset.type !== scheduleFilter.value);
    });
  });

  // Переключение отзывов с автоматической прокруткой
  const slides = [...document.querySelectorAll(".review-slide")];
  const dotsContainer = document.querySelector("#review-dots");
  let currentSlide = 0;
  let sliderTimer;
  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === currentSlide));
    [...dotsContainer.children].forEach((dot, dotIndex) => dot.setAttribute("aria-current", String(dotIndex === currentSlide)));
  };
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Показать отзыв ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      startSlider();
    });
    dotsContainer.append(dot);
  });
  const startSlider = () => {
    window.clearInterval(sliderTimer);
    sliderTimer = window.setInterval(() => showSlide(currentSlide + 1), 5500);
  };
  document.querySelector("#review-prev").addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startSlider();
  });
  document.querySelector("#review-next").addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startSlider();
  });
  startSlider();

  // Открытие изображений галереи в доступном модальном просмотре
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImage.src = "";
    document.body.classList.remove("menu-open");
  };
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = image.alt;
      lightbox.hidden = false;
      document.body.classList.add("menu-open");
      lightbox.querySelector(".lightbox-close").focus();
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // Нельзя выбрать дату в прошлом
  const dateInput = document.querySelector("#date");
  const today = new Date();
  dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // Проверка формы с понятной ошибкой рядом с каждым полем
  const form = document.querySelector("#trial-form");
  const successMessage = document.querySelector("#form-success");
  const validators = {
    name: (value) => value.trim().length >= 2 ? "" : "Введите имя (не менее 2 символов).",
    phone: (value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15 ? "" : "Введите корректный номер телефона.";
    },
    direction: (value) => value ? "" : "Выберите направление.",
    date: (value) => value && value >= dateInput.min ? "" : "Выберите сегодняшнюю или будущую дату.",
  };
  Object.keys(validators).forEach((name) => {
    const field = form.elements.namedItem(name);
    field.addEventListener("input", () => {
      field.closest(".form-row").classList.remove("has-error");
      field.closest(".form-row").querySelector(".field-error").textContent = "";
    });
    field.addEventListener("change", () => {
      field.closest(".form-row").classList.remove("has-error");
      field.closest(".form-row").querySelector(".field-error").textContent = "";
    });
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalidField;
    Object.entries(validators).forEach(([name, validate]) => {
      const field = form.elements.namedItem(name);
      const error = validate(field.value);
      const row = field.closest(".form-row");
      row.classList.toggle("has-error", Boolean(error));
      row.querySelector(".field-error").textContent = error;
      if (error && !firstInvalidField) firstInvalidField = field;
    });
    if (firstInvalidField) {
      successMessage.hidden = true;
      firstInvalidField.focus();
      return;
    }
    form.reset();
    dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    if (currentLocation) {
      document.querySelector("#form-country-value").value = currentLocation.country.name;
      document.querySelector("#form-city-value").value = currentLocation.city;
    }
    successMessage.hidden = false;
  });

  // Кнопка прокрутки наверх
  const backToTop = document.querySelector("#back-to-top");
  const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 500);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Выбор локации и демонстрационные данные филиала
  const locationModal = document.querySelector("#location-modal");
  const locationTrigger = document.querySelector("#location-trigger");
  const countryInput = document.querySelector("#country-search");
  const cityInput = document.querySelector("#city-search");
  const countryOptions = document.querySelector("#country-options");
  const cityOptions = document.querySelector("#city-options");
  const locationMessage = document.querySelector("#location-message");
  const locationSubmit = document.querySelector("#location-submit");
  const locationClose = document.querySelector("#location-close");
  const locationForm = document.querySelector("#location-form");
  const locationGeolocate = document.querySelector("#location-geolocate");
  const mapLoading = document.querySelector("#map-loading");
  const mapPlaceholder = document.querySelector("#map-placeholder");
  const mapFallback = document.querySelector("#map-fallback");
  const mapLocationStatus = document.querySelector("#map-location-status");
  const trialPhone = document.querySelector("#phone");
  let countries = [];
  let selectedCountry = null;
  let selectedCity = "";
  let currentLocation = null;
  let exchangeRates = { USD: 1 };
  let cityCoordinates = null;
  let leafletMap = null;
  let branchMarker = null;
  let countryActiveIndex = -1;
  let cityActiveIndex = -1;
  let citySearchTimer;
  let geocodeRequestId = 0;
  let mapTileLoaded = false;
  let mapTileErrors = 0;
  let mapTilesSucceeded = 0;
  let mapFallbackTimer;

  const setLocationMessage = (message, isError = false, isLoading = false) => {
    locationMessage.replaceChildren();
    if (isLoading) {
      const spinner = document.createElement("span");
      spinner.className = "spinner location-spinner";
      spinner.setAttribute("aria-hidden", "true");
      locationMessage.append(spinner);
    }
    locationMessage.append(document.createTextNode(message));
    locationMessage.classList.toggle("is-error", isError);
    locationMessage.classList.toggle("is-loading", isLoading);
  };
  const syncLocationFields = (country, city) => {
    countryInput.value = `${country.flag || "🌍"} ${country.name}`;
    cityInput.value = city;
    cityInput.disabled = false;
    cityInput.placeholder = "Введите название города…";
    locationSubmit.disabled = !country || !city;
  };
  const openLocationModal = () => {
    closeMenu();
    locationModal.hidden = false;
    document.body.classList.add("menu-open");
    if (selectedCountry && selectedCity) {
      syncLocationFields(selectedCountry, selectedCity);
      if (!selectedCountry.cities) {
        const country = selectedCountry;
        cityInput.disabled = true;
        cityInput.placeholder = "Загружаем города…";
        setLocationMessage(`Загружаем города: ${country.name}…`, false, true);
        window.VitaGeo.loadCities(country).then((result) => {
          if (selectedCountry !== country) return;
          country.cities = result.cities;
          cityInput.disabled = false;
          cityInput.placeholder = "Введите название города…";
          setLocationMessage(`Выбран филиал: ${selectedCity}, ${country.name}.`);
        });
      } else {
        setLocationMessage(`Выбран филиал: ${selectedCity}, ${selectedCountry.name}.`);
      }
    }
    window.setTimeout(() => countryInput.focus(), 50);
  };
  const closeLocationModal = () => {
    if (locationModal.hidden) return;
    locationModal.hidden = true;
    document.body.classList.remove("menu-open");
    locationTrigger.focus();
  };
  locationTrigger.addEventListener("click", openLocationModal);
  locationClose.addEventListener("click", closeLocationModal);
  locationModal.addEventListener("click", (event) => {
    if (event.target === locationModal) closeLocationModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !locationModal.hidden) closeLocationModal();
    if (event.key !== "Tab" || locationModal.hidden) return;
    const focusable = [...locationModal.querySelectorAll("button:not(:disabled), input:not(:disabled)")];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const renderOptions = (container, items, renderLabel, onSelect, type) => {
    container.replaceChildren();
    const activeIndex = type === "country" ? countryActiveIndex : cityActiveIndex;
    items.forEach((item, index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "location-option";
      option.id = `${type}-option-${index}`;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", String(index === activeIndex));
      const label = renderLabel(item);
      if (type === "country") {
        const flag = document.createElement("span");
        flag.className = "location-option-flag";
        flag.textContent = item.flag;
        const name = document.createElement("span");
        name.textContent = label;
        option.append(flag, name);
      } else {
        option.textContent = label;
      }
      option.addEventListener("pointerdown", (event) => event.preventDefault());
      option.addEventListener("click", () => onSelect(item));
      container.append(option);
    });
    const input = type === "country" ? countryInput : cityInput;
    const isOpen = items.length > 0;
    container.hidden = !isOpen;
    input.setAttribute("aria-expanded", String(isOpen));
    if (activeIndex >= 0 && activeIndex < items.length) input.setAttribute("aria-activedescendant", `${type}-option-${activeIndex}`);
    else input.removeAttribute("aria-activedescendant");
  };

  const closeOptions = (input, container, type) => {
    container.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    if (type === "country") countryActiveIndex = -1;
    else cityActiveIndex = -1;
  };

  const findCountries = (query) => {
    const normalized = query.trim().toLocaleLowerCase();
    return countries.filter((country) =>
      country.name.toLocaleLowerCase().includes(normalized) ||
      country.englishName.toLocaleLowerCase().includes(normalized) ||
      country.code.toLocaleLowerCase() === normalized
    ).slice(0, 50);
  };
  const findCities = (query) => {
    if (!selectedCountry?.cities) return [];
    const normalized = query.trim().toLocaleLowerCase();
    const matching = normalized
      ? selectedCountry.cities.filter((city) => city.toLocaleLowerCase().includes(normalized))
      : selectedCountry.cities;
    return matching.slice(0, 50);
  };

  const selectCity = (city) => {
    window.clearTimeout(citySearchTimer);
    geocodeRequestId += 1;
    selectedCity = city;
    cityCoordinates = null;
    cityInput.value = city;
    cityActiveIndex = -1;
    closeOptions(cityInput, cityOptions, "city");
    locationSubmit.disabled = !selectedCountry || !selectedCity;
    setLocationMessage("Город выбран. Нажмите кнопку, чтобы открыть филиал и карту.");
  };

  const selectCountry = async (country) => {
    selectedCountry = country;
    selectedCity = "";
    cityCoordinates = null;
    countryInput.value = `${country.flag} ${country.name}`;
    countryActiveIndex = -1;
    closeOptions(countryInput, countryOptions, "country");
    cityInput.value = "";
    cityInput.disabled = true;
    cityInput.placeholder = "Загружаем города…";
    locationSubmit.disabled = true;
    setLocationMessage(`Загружаем города: ${country.name}…`, false, true);
    const result = await window.VitaGeo.loadCities(country);
    if (selectedCountry !== country) return;
    country.cities = result.cities;
    cityInput.disabled = false;
    cityInput.placeholder = "Введите название города…";
    cityInput.focus();
    if (result.cities.length === 1) selectCity(result.cities[0]);
    else {
      setLocationMessage(result.offline
        ? "Список городов временно недоступен. Выберите город из резерва или введите название вручную."
        : `Выберите город из списка «${country.name}» или введите его вручную.`);
      showCityOptions("");
    }
  };

  const showCountryOptions = () => {
    const matches = findCountries(countryInput.value.replace(/^[^\p{L}\p{N}]+\s*/u, ""));
    countryActiveIndex = -1;
    renderOptions(countryOptions, matches, (country) => country.name, selectCountry, "country");
  };
  const showCityOptions = (query) => {
    const matches = findCities(query);
    const options = [...matches];
    if (query.trim() && !matches.some((city) => city.toLocaleLowerCase() === query.trim().toLocaleLowerCase())) {
      if (options.length >= 50) options.length = 49;
      options.push({ manual: true, name: query.trim() });
    }
    cityActiveIndex = -1;
    renderOptions(cityOptions, options, (city) => typeof city === "string" ? city : `Найти «${city.name}» на карте`, (city) => {
      if (typeof city === "string") selectCity(city);
      else {
        selectCity(city.name);
        locateTypedCity(city.name);
      }
    }, "city");
  };

  const locateTypedCity = (city) => {
    const requestId = ++geocodeRequestId;
    window.clearTimeout(citySearchTimer);
    if (!selectedCountry || city.trim().length < 2) return;
    setLocationMessage(`Ищем город «${city}» на карте…`, false, true);
    citySearchTimer = window.setTimeout(async () => {
      try {
        const result = await window.VitaGeo.geocodeCity(city, selectedCountry);
        if (requestId !== geocodeRequestId || cityInput.value.trim() !== city) return;
        if (!result) {
          selectedCity = city;
          cityCoordinates = Number.isFinite(selectedCountry.lat) && Number.isFinite(selectedCountry.lon)
            ? { lat: selectedCountry.lat, lon: selectedCountry.lon, approximate: true }
            : null;
          locationSubmit.disabled = !cityCoordinates;
          setLocationMessage(cityCoordinates
            ? `Точные координаты «${city}» не найдены. Можно продолжить с приблизительным центром страны.`
            : `Город «${city}» не найден. Проверьте написание или выберите его из списка.`, true);
          return;
        }
        cityCoordinates = result;
        selectedCity = city;
        locationSubmit.disabled = false;
        setLocationMessage(`Найден город «${city}». Можно показать филиал на карте.`);
      } catch {
        if (requestId !== geocodeRequestId) return;
        selectedCity = city;
        cityCoordinates = Number.isFinite(selectedCountry.lat) && Number.isFinite(selectedCountry.lon)
          ? { lat: selectedCountry.lat, lon: selectedCountry.lon, approximate: true }
          : null;
        locationSubmit.disabled = !cityCoordinates;
        setLocationMessage(cityCoordinates
          ? "Сервис координат недоступен. Можно продолжить с приблизительным центром страны."
          : "Не удалось найти координаты. Проверьте подключение или выберите город из списка.", true);
      }
    }, 850);
  };

  countryInput.addEventListener("input", () => {
    const typed = countryInput.value.replace(/^[^\p{L}\p{N}]+\s*/u, "").toLocaleLowerCase();
    if (selectedCountry && typed !== selectedCountry.name.toLocaleLowerCase() && typed !== selectedCountry.englishName.toLocaleLowerCase()) {
      selectedCountry = null;
      selectedCity = "";
      cityInput.value = "";
      cityInput.disabled = true;
      cityInput.placeholder = "Сначала выберите страну";
      locationSubmit.disabled = true;
    }
    showCountryOptions();
  });
  countryInput.addEventListener("focus", showCountryOptions);
  countryInput.addEventListener("keydown", (event) => {
    const matches = findCountries(countryInput.value.replace(/^[^\p{L}\p{N}]+\s*/u, ""));
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!matches.length) return;
      countryActiveIndex = Math.max(0, Math.min(matches.length - 1, countryActiveIndex + (event.key === "ArrowDown" ? 1 : -1)));
      renderOptions(countryOptions, matches, (country) => country.name, selectCountry, "country");
    } else if (event.key === "Enter" && countryActiveIndex >= 0) {
      event.preventDefault();
      selectCountry(matches[countryActiveIndex]);
    } else if (event.key === "Escape") closeOptions(countryInput, countryOptions, "country");
  });

  cityInput.addEventListener("input", () => {
    selectedCity = "";
    cityCoordinates = null;
    locationSubmit.disabled = true;
    const query = cityInput.value.trim();
    showCityOptions(query);
    if (!query) {
      setLocationMessage(selectedCountry ? `Выберите город из списка «${selectedCountry.name}».` : "Сначала выберите страну.");
      return;
    }
    const exactCity = selectedCountry?.cities?.some((city) => city.toLocaleLowerCase() === query.toLocaleLowerCase());
    if (!exactCity) locateTypedCity(query);
    else setLocationMessage(`Выберите «${query}» в списке, чтобы подтвердить город.`);
  });
  cityInput.addEventListener("focus", () => showCityOptions(cityInput.value.trim()));
  cityInput.addEventListener("keydown", (event) => {
    const matches = findCities(cityInput.value);
    const options = [...matches];
    const query = cityInput.value.trim();
    if (query && !matches.some((city) => city.toLocaleLowerCase() === query.toLocaleLowerCase())) {
      if (options.length >= 50) options.length = 49;
      options.push({ manual: true, name: query });
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!options.length) return;
      cityActiveIndex = Math.max(0, Math.min(options.length - 1, cityActiveIndex + (event.key === "ArrowDown" ? 1 : -1)));
      renderOptions(cityOptions, options, (city) => typeof city === "string" ? city : `Найти «${city.name}» на карте`, (city) => {
        if (typeof city === "string") selectCity(city);
        else {
          selectCity(city.name);
          locateTypedCity(city.name);
        }
      }, "city");
    } else if (event.key === "Enter" && cityActiveIndex >= 0) {
      event.preventDefault();
      const city = options[cityActiveIndex];
      if (typeof city === "string") selectCity(city);
      else {
        selectCity(city.name);
        locateTypedCity(city.name);
      }
    } else if (event.key === "Enter" && query && selectedCountry) {
      event.preventDefault();
      selectCity(query);
      locateTypedCity(query);
    } else if (event.key === "Escape") closeOptions(cityInput, cityOptions, "city");
  });

  const updateContacts = (location) => {
    const { country, city } = location;
    const streets = ["Зелёный проспект", "улица Парковая", "проспект Здоровья", "улица Лесная"];
    const streetIndex = [...city].reduce((sum, char) => sum + char.charCodeAt(0), 0) % streets.length;
    const street = `${streets[streetIndex]}, 18`;
    const dialingCode = country.dial || "+1";
    const phone = `${dialingCode} 000 555 01 ${String((city.length * 7) % 90 + 10)}`;
    const slug = (country.code || "world").toLocaleLowerCase();
    const hoursIndex = ([...city].reduce((sum, char) => sum + char.charCodeAt(0), 0) + (country.code?.charCodeAt(0) || 0)) % 3;
    const branchHours = [
      "Пн–Пт: 06:00–23:00<br>Сб–Вс: 08:00–22:00",
      "Пн–Пт: 06:30–22:30<br>Сб–Вс: 08:00–21:00",
      "Пн–Пт: 07:00–23:00<br>Сб–Вс: 08:00–22:00",
    ][hoursIndex];
    document.querySelector("#current-location").textContent = `${city}, ${country.name}`;
    document.querySelector("#hero-city").textContent = city;
    document.querySelector("#branch-address").textContent = `${city}, ${street} · VitaLife ${city}`;
    document.querySelector("#branch-hours").innerHTML = branchHours;
    const phoneLink = document.querySelector("#branch-phone");
    phoneLink.textContent = phone;
    phoneLink.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
    const emailLink = document.querySelector("#branch-email");
    emailLink.textContent = `hello.${slug}@vitalife.global`;
    emailLink.href = `mailto:hello.${slug}@vitalife.global`;
    document.querySelector("#form-city").textContent = city;
    document.querySelector("#form-country").textContent = country.name;
    document.querySelector("#form-country-value").value = country.name;
    document.querySelector("#form-city-value").value = city;
    trialPhone.placeholder = `${dialingCode} ___ ___ __ __`;
    document.querySelector(".footer-contact > a[href^='tel:']").textContent = phone;
    document.querySelector(".footer-contact > a[href^='tel:']").href = phoneLink.href;
    document.querySelector(".footer-contact > a[href^='mailto:']").textContent = emailLink.textContent;
    document.querySelector(".footer-contact > a[href^='mailto:']").href = emailLink.href;
    document.querySelector(".footer-contact > p").textContent = `${city}, ${street}`;
    const faqPhone = document.querySelector("#faq-phone");
    faqPhone.textContent = phone;
    faqPhone.href = phoneLink.href;
    const routeUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${city}, ${country.englishName}`)}&travelmode=driving`;
    document.querySelector("#route-link").href = routeUrl;
    document.querySelector("#map-caption").href = routeUrl;
    document.querySelector("#map-fallback-link").href = routeUrl;
  };

  const updatePrices = (currency) => {
    document.querySelectorAll("[data-price-usd]").forEach((price) => {
      const usdAmount = Number(price.dataset.priceUsd);
      const rate = exchangeRates[currency] || 1;
      const estimate = usdAmount * rate;
      const magnitude = 10 ** Math.floor(Math.log10(Math.max(estimate, 1)));
      const step = estimate >= 10000 ? 500 : estimate >= 1000 ? 100 : estimate >= 100 ? 10 : estimate >= 10 ? 1 : Math.max(0.1, magnitude / 10);
      const rounded = Math.round(estimate / step) * step;
      let formatted;
      try {
        formatted = new Intl.NumberFormat("ru-RU", {
          style: "currency",
          currency,
          currencyDisplay: "symbol",
          maximumFractionDigits: 0,
        }).format(rounded);
      } catch {
        formatted = `${Math.round(rounded).toLocaleString("ru-RU")} ${currency}`;
      }
      price.replaceChildren(document.createTextNode(formatted));
      const period = document.createElement("span");
      period.textContent = " / месяц";
      price.append(period);
    });
  };

  const showMapFallback = () => {
    mapLoading.hidden = true;
    mapFallback.hidden = false;
  };
  const initializeMap = (center) => {
    if (!window.L) {
      showMapFallback();
      return false;
    }
    if (leafletMap) return true;
    try {
      leafletMap = window.L.map("branch-map", { scrollWheelZoom: false }).setView(center, 13);
      const tiles = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(leafletMap);
      const showLoadedMap = () => {
        mapTileLoaded = true;
        mapLoading.hidden = true;
        mapFallback.hidden = true;
        window.clearTimeout(mapFallbackTimer);
      };
      tiles.on("tileload", () => {
        mapTilesSucceeded += 1;
        showLoadedMap();
      });
      tiles.on("load", () => {
        if (mapTilesSucceeded) showLoadedMap();
        else showMapFallback();
      });
      tiles.on("tileerror", () => {
        mapTileErrors += 1;
        if (!mapTileLoaded && mapTileErrors >= 4) showMapFallback();
      });
      return true;
    } catch (error) {
      console.warn("Не удалось инициализировать интерактивную карту.", error);
      showMapFallback();
      return false;
    }
  };

  const updateMap = async (location, coordinates = null) => {
    mapLoading.hidden = false;
    mapPlaceholder.hidden = true;
    mapFallback.hidden = true;
    let point = coordinates;
    if (!point) {
      try {
        point = await window.VitaGeo.geocodeCity(location.city, location.country);
      } catch (error) {
        console.warn("Не удалось определить координаты города.", error);
      }
    }
    if (!point && Number.isFinite(location.country.lat) && Number.isFinite(location.country.lon)) {
      point = { lat: location.country.lat, lon: location.country.lon, approximate: true };
    }
    if (!Number.isFinite(point?.lat) || !Number.isFinite(point?.lon)) {
      showMapFallback();
      return;
    }
    const routeUrl = `https://www.google.com/maps/dir/?api=1&destination=${point.lat},${point.lon}&travelmode=driving`;
    document.querySelector("#route-link").href = routeUrl;
    document.querySelector("#map-caption").href = routeUrl;
    document.querySelector("#map-fallback-link").href = routeUrl;
    if (point.approximate) {
      mapLocationStatus.hidden = false;
      mapLocationStatus.classList.add("is-error");
      mapLocationStatus.textContent = "Точные координаты города недоступны; отмечен приблизительный центр страны.";
    } else {
      mapLocationStatus.hidden = true;
      mapLocationStatus.classList.remove("is-error");
    }
    const mapAlreadyInitialized = Boolean(leafletMap);
    mapTileLoaded = false;
    mapTileErrors = 0;
    mapTilesSucceeded = 0;
    window.clearTimeout(mapFallbackTimer);
    mapFallbackTimer = window.setTimeout(() => {
      if (!mapTileLoaded) showMapFallback();
    }, 10000);
    if (!initializeMap([point.lat, point.lon])) return;
    const branchAddress = document.querySelector("#branch-address").textContent;
    const popup = document.createElement("div");
    const popupTitle = document.createElement("strong");
    popupTitle.textContent = `VitaLife ${location.city}`;
    popup.append(popupTitle, document.createElement("br"), document.createTextNode(branchAddress));
    if (!branchMarker) branchMarker = window.L.marker([point.lat, point.lon]).addTo(leafletMap);
    branchMarker.setLatLng([point.lat, point.lon]).bindPopup(popup);
    if (mapAlreadyInitialized) leafletMap.flyTo([point.lat, point.lon], 13, { duration: 1.3 });
    if (coordinates) branchMarker.openPopup();
    window.setTimeout(() => leafletMap.invalidateSize(), 100);
  };

  const saveAndApplyLocation = async (country, city, coordinates = null) => {
    if (!country || !city) return;
    selectedCountry = country;
    selectedCity = city;
    cityCoordinates = coordinates;
    currentLocation = { country, city };
    syncLocationFields(country, city);
    try {
      localStorage.setItem("vitalife-location-v1", JSON.stringify({
        country: { name: country.name, englishName: country.englishName, code: country.code, flag: country.flag, currency: country.currency, dial: country.dial, capital: country.capital, lat: country.lat, lon: country.lon },
        city,
      }));
    } catch {
      // Текущая сессия сохраняет выбор в памяти, даже если локальное хранилище недоступно.
    }
    updateContacts(currentLocation);
    updatePrices(country.currency || "USD");
    await updateMap(currentLocation, coordinates);
    closeOptions(countryInput, countryOptions, "country");
    closeOptions(cityInput, cityOptions, "city");
    closeLocationModal();
  };

  locationForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!selectedCountry || !selectedCity) {
      setLocationMessage("Выберите страну и город, чтобы продолжить.", true);
      return;
    }
    locationSubmit.disabled = true;
    setLocationMessage(`Открываем филиал VitaLife в городе ${selectedCity}…`, false, true);
    window.clearTimeout(citySearchTimer);
    geocodeRequestId += 1;
    let coordinates = cityCoordinates;
    if (!coordinates) {
      try {
        coordinates = await window.VitaGeo.geocodeCity(selectedCity, selectedCountry);
      } catch (error) {
        console.warn("Не удалось найти координаты выбранного города.", error);
      }
    }
    if (!coordinates && Number.isFinite(selectedCountry.lat) && Number.isFinite(selectedCountry.lon)) {
      coordinates = { lat: selectedCountry.lat, lon: selectedCountry.lon, approximate: true };
    }
    if (!coordinates && !Number.isFinite(selectedCountry.lat)) {
      locationSubmit.disabled = false;
      setLocationMessage("Координаты города пока недоступны. Проверьте название и попробуйте ещё раз.", true);
      return;
    }
    await saveAndApplyLocation(selectedCountry, selectedCity, coordinates);
  });

  const countryMatchesLocation = (country, name) =>
    window.VitaGeo.namesMatch(country.name, name) ||
    window.VitaGeo.namesMatch(country.englishName, name) ||
    country.code.toLocaleLowerCase() === name.toLocaleLowerCase();

  const handleGeolocation = () => {
    const reportLocation = (message, isError = false, isLoading = false) => {
      if (!locationModal.hidden) {
        setLocationMessage(message, isError, isLoading);
        return;
      }
      mapLocationStatus.hidden = false;
      mapLocationStatus.textContent = message;
      mapLocationStatus.classList.toggle("is-error", isError);
    };
    if (!navigator.geolocation) {
      reportLocation("Браузер не поддерживает определение местоположения.", true);
      return;
    }
    locationGeolocate.disabled = true;
    reportLocation("Определяем ваше местоположение…", false, true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const found = await window.VitaGeo.reverseGeocode(position.coords.latitude, position.coords.longitude);
        const country = countries.find((item) => countryMatchesLocation(item, found.country));
        if (!country) throw new Error("Страна не найдена в справочнике.");
        await saveAndApplyLocation(country, found.city, { lat: found.lat, lon: found.lon });
        reportLocation(`Местоположение определено: ${found.city}, ${country.name}.`);
      } catch (error) {
        console.warn("Не удалось определить страну и город.", error);
        reportLocation("Не удалось определить город. Выберите страну и город вручную.", true);
      } finally {
        locationGeolocate.disabled = false;
      }
    }, (error) => {
      const message = error.code === error.PERMISSION_DENIED
        ? "Доступ к геолокации запрещён. Выберите страну и город вручную."
        : "Не удалось получить местоположение. Проверьте настройки устройства и попробуйте снова.";
      reportLocation(message, true);
      locationGeolocate.disabled = false;
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  };
  locationGeolocate.addEventListener("click", handleGeolocation);
  document.querySelector("#locate-me").addEventListener("click", handleGeolocation);

  // Загружаем мировые справочники и восстанавливаем последний выбранный филиал
  (async () => {
    const cachedLocation = (() => {
      try {
        return JSON.parse(localStorage.getItem("vitalife-location-v1") || "null");
      } catch {
        return null;
      }
    })();
    if (!cachedLocation) {
      openLocationModal();
      setLocationMessage("Загружаем список стран…", false, true);
    }

    if (cachedLocation?.country && cachedLocation.city) {
      selectedCountry = cachedLocation.country;
      selectedCity = cachedLocation.city;
      syncLocationFields(selectedCountry, selectedCity);
      currentLocation = { country: selectedCountry, city: selectedCity };
      updateContacts(currentLocation);
      updatePrices(selectedCountry.currency || "USD");
      updateMap(currentLocation);
      locationModal.hidden = true;
      document.body.classList.remove("menu-open");
    }
    window.VitaGeo.loadCountries().then((countryResult) => {
      countries = countryResult.countries;
      if (!cachedLocation) {
        setLocationMessage(countryResult.offline
          ? "Список стран временно недоступен. Доступен резервный список популярных стран."
          : "Выберите страну из списка или начните вводить название.");
        showCountryOptions();
      } else {
        selectedCountry = countries.find((item) =>
          item.code === cachedLocation.country.code ||
          countryMatchesLocation(item, cachedLocation.country.englishName || cachedLocation.country.name)
        ) || cachedLocation.country;
        currentLocation = { country: selectedCountry, city: cachedLocation.city };
        updateContacts(currentLocation);
        updatePrices(selectedCountry.currency || "USD");
        updateMap(currentLocation);
      }
    });
    window.VitaGeo.loadExchangeRates().then((ratesResult) => {
      exchangeRates = ratesResult.rates;
      if (currentLocation?.country?.currency) updatePrices(currentLocation.country.currency);
    });
  })();

});
