
// to listen to the tab system of chrome to find out wether the current tab is a youtube page
chrome.tabs.onUpdated.addListener((tabID, changeInfo, tab) => {
  if (
    changeInfo === "complete" &&
    tab.url &&
    tab.url.includes("youtube.com/watch")
  ) {
    const queryParams = tab.url.split("?")[1];
    const urlParamaters = new URLSearchParams(queryParams);
    console.log(urlParamaters);

    //send a message to content script that says a new video and has loaded and this is the id
    chrome.tabs.sendMessage(tabID, {
      type: "NEW",
      videoID: urlParamaters.get("v"),
    });
  }
});
