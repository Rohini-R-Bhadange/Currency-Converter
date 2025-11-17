const currencyList = {
  "USD": "US Dollar 🇺🇸",
  "INR": "Indian Rupee 🇮🇳",
  "EUR": "Euro 🇪🇺",
  "GBP": "British Pound 🇬🇧",
  "JPY": "Japanese Yen 🇯🇵",
  "AUD": "Australian Dollar 🇦🇺",
  "CAD": "Canadian Dollar 🇨🇦",
  "CNY": "Chinese Yuan 🇨🇳",
  "AED": "UAE Dirham 🇦🇪",
  "CHF": "Swiss Franc 🇨🇭"
};

// fill dropdowns
const fromSel = document.getElementById("from");
const toSel = document.getElementById("to");

for (let c in currencyList) {
  fromSel.innerHTML += `<option value="${c}">${currencyList[c]}</option>`;
  toSel.innerHTML += `<option value="${c}">${currencyList[c]}</option>`;
}

// swap button
document.getElementById("swap-btn").addEventListener("click", () => {
  let temp = fromSel.value;
  fromSel.value = toSel.value;
  toSel.value = temp;
});

// convert currency
document.getElementById("convert-btn").addEventListener("click", convertCurrency);

async function convertCurrency() {
  let amount = document.getElementById("amount").value;
  let from = fromSel.value;
  let to = toSel.value;

  if (!amount) {
    alert("Enter amount!");
    return;
  }

  const api = `https://api.exchangerate-api.com/v4/latest/${from}`;

  let res = await fetch(api);
  let data = await res.json();

  let rate = data.rates[to];
  let converted = (amount * rate).toFixed(2);

  document.getElementById("result").innerHTML =
    `Converted Amount: <b>${converted} ${to}</b>`;
}
