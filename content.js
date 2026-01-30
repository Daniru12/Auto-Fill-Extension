chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "fillForms") {
    chrome.storage.sync.get(["userData"], (result) => {
      if (!result.userData) return;

      const data = result.userData;

      document.querySelectorAll("input").forEach(input => {
        const type = input.type.toLowerCase();
        const name = input.name.toLowerCase();
        const id = input.id.toLowerCase();
        const placeholder = input.placeholder.toLowerCase();

        const field = name + id + placeholder;

        if (field.includes("name")) input.value = data.name;
        if (field.includes("email")) input.value = data.email;
        if (field.includes("phone")) input.value = data.phone;
        if (field.includes("address")) input.value = data.address;
      });
    });
  }
});
