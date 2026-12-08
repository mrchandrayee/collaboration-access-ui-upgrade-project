(() => {
  const toast = document.getElementById("toast");
  let toastTimer;
  const notify = message => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  };

  // Keep the basic and premium demos independent, just like two UI previews.
  function setupInvite(formId, emailId, permissionId, peopleId, countId) {
    const form = document.getElementById(formId);
    const email = document.getElementById(emailId);
    const permission = document.getElementById(permissionId);
    const people = document.getElementById(peopleId);
    const count = document.getElementById(countId);

    form.addEventListener("submit", event => {
      event.preventDefault();
      const address = email.value.trim();
      if (!address || !email.checkValidity()) {
        email.reportValidity();
        return;
      }
      const exists = [...people.querySelectorAll(".person-info small")]
        .some(node => node.textContent.toLowerCase() === address.toLowerCase());
      if (exists) {
        notify("This person already has access.");
        return;
      }
      const name = address.split("@")[0].replace(/[._-]+/g, " ")
        .replace(/\b\w/g, char => char.toUpperCase());
      const initials = name.split(" ").map(part => part[0]).join("").slice(0, 2);
      const row = document.createElement("div");
      row.className = "person-row";
      const avatar = document.createElement("span");
      avatar.className = "avatar " + (people.children.length % 2 ? "purple" : "blue");
      avatar.textContent = initials;
      const info = document.createElement("span");
      info.className = "person-info";
      const personName = document.createElement("b");
      personName.textContent = name;
      const personEmail = document.createElement("small");
      personEmail.textContent = address;
      info.append(personName, personEmail);
      const role = document.createElement("select");
      role.setAttribute("aria-label", `${name} permission`);
      ["Can edit", "Can view"].forEach(value => {
        const option = document.createElement("option");
        option.textContent = value;
        option.selected = value === permission.value;
        role.append(option);
      });
      const remove = document.createElement("button");
      remove.className = "remove-btn";
      remove.type = "button";
      remove.setAttribute("aria-label", `Remove ${name}`);
      remove.textContent = "×";
      row.append(avatar, info, role, remove);
      people.append(row);
      email.value = "";
      updateCount();
      notify(`${name} added with ${permission.value.toLowerCase()} access.`);
    });

    function updateCount() {
      count.textContent = people.querySelectorAll(".person-row").length;
    }
    people.addEventListener("click", event => {
      const remove = event.target.closest(".remove-btn");
      if (!remove) return;
      const row = remove.closest(".person-row");
      const name = row.querySelector(".person-info b")?.textContent || "Member";
      row.remove();
      updateCount();
      notify(`${name} removed from this demo.`);
    });
    updateCount();
  }

  setupInvite("basicInviteForm", "basicEmail", "basicPermission", "basicPeople", "basicCount");
  setupInvite("premiumInviteForm", "premiumEmail", "premiumPermission", "premiumPeople", "premiumCount");

  // Premium access cards: selecting a card updates its active visual state.
  const premiumAccessCards = document.querySelectorAll(".premium-access-card");
  premiumAccessCards.forEach(card => card.addEventListener("click", () => {
    premiumAccessCards.forEach(item => item.classList.remove("active"));
    card.classList.add("active");
    const input = card.querySelector('input[type="radio"]');
    if (input) input.checked = true;
    notify(input?.value === "private" ? "Private link access selected." : "Team members access selected.");
  }));

  document.querySelectorAll('input[name="basic-access"]').forEach(input => {
    input.addEventListener("change", () => notify(
      input.value === "private" ? "Private link access selected." : "Team members access selected."
    ));
  });

  document.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        notify("Access link copied to clipboard.");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.append(helper);
        helper.select();
        const copied = document.execCommand("copy");
        helper.remove();
        notify(copied ? "Access link copied to clipboard." : "Copy unavailable in this browser.");
      }
    });
  });

  document.querySelectorAll(".close-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".access-card");
      card.classList.toggle("dialog-hidden");
      button.textContent = card.classList.contains("dialog-hidden") ? "+" : "×";
      notify(card.classList.contains("dialog-hidden") ? "Dialog preview minimized." : "Dialog preview restored.");
    });
  });
})();