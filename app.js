// FREE & RELIABLE API (NO KEY)

const BASE_URL = "https://open.er-api.com/v6/latest";

// DOM ELEMENTS

const dropdowns = document.querySelectorAll(".dropdown select");
const button = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");
const swapIcon = document.querySelector(".fa-arrow-right-arrow-left");

// POPULATE DROPDOWNS

for (let select of dropdowns) {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
    updateExchangeRate();
  });
}

// UPDATE EXCHANGE RATE

const updateExchangeRate = async () => {
  let amountVal = amountInput.value;

  if (amountVal === "" || amountVal <= 0) {
    amountVal = 1;
    amountInput.value = 1;
  }

  try {
    const URL = `${BASE_URL}/${fromCurr.value}`;
    const response = await fetch(URL);
    const data = await response.json();

    if (data.result !== "success") {
      throw new Error("API failed");
    }

    const rate = data.rates[toCurr.value];
    const finalAmount = (amountVal * rate).toFixed(2);

    msg.innerText = `${amountVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    console.error(error);
    msg.innerText = "Unable to fetch exchange rate";
  }
};

// UPDATE FLAG

const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const img = element.parentElement.querySelector("img");

  if (countryCode) {
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
};

// SWAP CURRENCY

swapIcon.addEventListener("click", () => {
  const temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

// AUTO CONVERT ON INPUT

amountInput.addEventListener("input", () => {
  updateExchangeRate();
});

// BUTTON CLICK

button.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

// INITIAL LOAD

window.addEventListener("load", () => {
  updateExchangeRate();
});
