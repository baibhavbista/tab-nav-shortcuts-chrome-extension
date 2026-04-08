chrome.commands.onCommand.addListener(async (command) => {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const activeIndex = tabs.findIndex((t) => t.active);
  let targetIndex;

  switch (command) {
    case "prev-tab":
      targetIndex = activeIndex > 0 ? activeIndex - 1 : tabs.length - 1;
      break;
    case "next-tab":
      targetIndex = activeIndex < tabs.length - 1 ? activeIndex + 1 : 0;
      break;
    case "first-tab":
      targetIndex = 0;
      break;
    case "last-tab":
      targetIndex = tabs.length - 1;
      break;
    default:
      return;
  }

  await chrome.tabs.update(tabs[targetIndex].id, { active: true });
});
