const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");

// Load saved data
chrome.storage.sync.get(["userData"], (result) => {
  if (result.userData) {
    nameInput.value = result.userData.name || "";
    emailInput.value = result.userData.email || "";
    phoneInput.value = result.userData.phone || "";
    addressInput.value = result.userData.address || "";
  }
});

// Save data
document.getElementById("save").addEventListener("click", () => {
  const userData = {
    name: nameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    address: addressInput.value
  };

  chrome.storage.sync.set({ userData }, () => {
    alert("Saved successfully!");
  });
});

// Send message to content script
document.getElementById("fill").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: "fillForms" });
});
