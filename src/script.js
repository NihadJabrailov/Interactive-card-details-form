// DOM elementləri: form, təsdiq ekranı və kart üzərindəki sahələr
const cardForm = document.getElementById("cardForm");
const completeState = document.getElementById("completeState");
const continueBtn = document.getElementById("continueBtn");

const cardholderNameInput = document.getElementById("cardholderName");
const cardNumberInput = document.getElementById("cardNumber");
const expMonthInput = document.getElementById("expMonth");
const expYearInput = document.getElementById("expYear");
const cvcInput = document.getElementById("cvc");

const cardNameDisplay = document.getElementById("cardNameDisplay");
const cardNumberDisplay = document.getElementById("cardNumberDisplay");
const cardMonthDisplay = document.getElementById("cardMonthDisplay");
const cardYearDisplay = document.getElementById("cardYearDisplay");
const cardCvcDisplay = document.getElementById("cardCvcDisplay");

const nameError = document.getElementById("nameError");
const numberError = document.getElementById("numberError");
const expError = document.getElementById("expError");
const cvcError = document.getElementById("cvcError");

const DEFAULT_VALUES = {
    name: "Jane Appleseed",
    number: "0000 0000 0000 0000",
    month: "00",
    year: "00",
    cvc: "000",
};

// Köməkçi xəta funksiyaları
function setError(inputEl, errorEl, message) {
    inputEl.classList.add("error");
    errorEl.textContent = message;
}

function clearError(inputEl, errorEl) {
    inputEl.classList.remove("error");
    errorEl.textContent = "";
}

// Kart nömrəsini hər 4 simvoldan bir boşluqla formatlayır və kursor mövqeyini qoruyur
function formatCardNumber(inputEl) {
    const cursorPos = inputEl.selectionStart ?? inputEl.value.length;
    const charsBeforeCursor = inputEl.value.slice(0, cursorPos).replace(/\s+/g, "").length;

    const raw = inputEl.value.replace(/\s+/g, "").slice(0, 16);
    const formatted = raw.replace(/(.{4})/g, "$1 ").trim();
    inputEl.value = formatted;

    let newCursorPos = charsBeforeCursor + Math.floor(Math.max(0, charsBeforeCursor - 1) / 4);
    newCursorPos = Math.min(newCursorPos, formatted.length);
    inputEl.setSelectionRange(newCursorPos, newCursorPos);

    return formatted;
}

// Canlı kart məlumatlarının yenilənməsi
cardholderNameInput.addEventListener("input", () => {
    cardNameDisplay.textContent = cardholderNameInput.value.trim() || DEFAULT_VALUES.name;
    clearError(cardholderNameInput, nameError);
});

cardNumberInput.addEventListener("input", () => {
    const formatted = formatCardNumber(cardNumberInput);
    cardNumberDisplay.textContent = formatted || DEFAULT_VALUES.number;
    clearError(cardNumberInput, numberError);
});

expMonthInput.addEventListener("input", () => {
    cardMonthDisplay.textContent = expMonthInput.value.trim() || DEFAULT_VALUES.month;
    expMonthInput.classList.remove("error");
    if (!expYearInput.classList.contains("error")) {
        expError.textContent = "";
    }
});

expYearInput.addEventListener("input", () => {
    cardYearDisplay.textContent = expYearInput.value.trim() || DEFAULT_VALUES.year;
    expYearInput.classList.remove("error");
    if (!expMonthInput.classList.contains("error")) {
        expError.textContent = "";
    }
});

cvcInput.addEventListener("input", () => {
    cvcInput.value = cvcInput.value.replace(/\s+/g, "");
    cardCvcDisplay.textContent = cvcInput.value.trim() || DEFAULT_VALUES.cvc;
    clearError(cvcInput, cvcError);
});

// Formun doğrulanması (validation)
function validateForm() {
    let isValid = true;

    // Kart sahibi adı
    const nameVal = cardholderNameInput.value.trim();
    if (!nameVal) {
        setError(cardholderNameInput, nameError, "Can't be blank");
        isValid = false;
    } else {
        clearError(cardholderNameInput, nameError);
    }

    // Kart nömrəsi
    const rawNumber = cardNumberInput.value.replace(/\s+/g, "");
    if (!rawNumber) {
        setError(cardNumberInput, numberError, "Can't be blank");
        isValid = false;
    } else if (/\D/.test(rawNumber)) {
        setError(cardNumberInput, numberError, "Wrong format, numbers only");
        isValid = false;
    } else if (rawNumber.length !== 16) {
        setError(cardNumberInput, numberError, "Must be 16 digits");
        isValid = false;
    } else {
        clearError(cardNumberInput, numberError);
    }

    // Son istifadə tarixi (MM / YY)
    const monthVal = expMonthInput.value.trim();
    const yearVal = expYearInput.value.trim();
    expMonthInput.classList.remove("error");
    expYearInput.classList.remove("error");
    expError.textContent = "";

    if (!monthVal || !yearVal) {
        if (!monthVal) expMonthInput.classList.add("error");
        if (!yearVal) expYearInput.classList.add("error");
        expError.textContent = "Can't be blank";
        isValid = false;
    } else if (/\D/.test(monthVal) || /\D/.test(yearVal)) {
        if (/\D/.test(monthVal)) expMonthInput.classList.add("error");
        if (/\D/.test(yearVal)) expYearInput.classList.add("error");
        expError.textContent = "Wrong format, numbers only";
        isValid = false;
    } else {
        const monthNum = Number(monthVal);
        if (monthNum < 1 || monthNum > 12) {
            expMonthInput.classList.add("error");
            expError.textContent = "Invalid month";
            isValid = false;
        } else if (yearVal.length < 2) {
            expYearInput.classList.add("error");
            expError.textContent = "Must be 2 digits";
            isValid = false;
        } else {
            const paddedMonth = monthVal.padStart(2, "0");
            expMonthInput.value = paddedMonth;
            cardMonthDisplay.textContent = paddedMonth;
        }
    }

    // CVC kodu
    const cvcVal = cvcInput.value.trim();
    if (!cvcVal) {
        setError(cvcInput, cvcError, "Can't be blank");
        isValid = false;
    } else if (/\D/.test(cvcVal)) {
        setError(cvcInput, cvcError, "Wrong format, numbers only");
        isValid = false;
    } else if (cvcVal.length !== 3) {
        setError(cvcInput, cvcError, "Must be 3 digits");
        isValid = false;
    } else {
        clearError(cvcInput, cvcError);
    }

    return isValid;
}

// Form göndərildikdə
cardForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateForm()) {
        cardForm.classList.add("hidden");
        completeState.classList.remove("hidden");
    }
});

// Təsdiq ekranında "Continue" klikləndikdə formun sıfırlanması
continueBtn.addEventListener("click", () => {
    cardForm.reset();

    clearError(cardholderNameInput, nameError);
    clearError(cardNumberInput, numberError);
    expMonthInput.classList.remove("error");
    expYearInput.classList.remove("error");
    expError.textContent = "";
    clearError(cvcInput, cvcError);

    cardNameDisplay.textContent = DEFAULT_VALUES.name;
    cardNumberDisplay.textContent = DEFAULT_VALUES.number;
    cardMonthDisplay.textContent = DEFAULT_VALUES.month;
    cardYearDisplay.textContent = DEFAULT_VALUES.year;
    cardCvcDisplay.textContent = DEFAULT_VALUES.cvc;

    completeState.classList.add("hidden");
    cardForm.classList.remove("hidden");
});
