// To add the button on the youtube page

(() => {
  let youtubeLeftControls, youtubePlayer;
  let currentVideo = "";
  let currentVideoBookmarks = [];

  // to listen to messaeg from background
  chrome.runtime.onMessage.addListener((obj, sender, response) => {
    const { type, value, videoID } = obj;
    if (type === "NEW") {
      currentVideo = videoID;
      newVideoLoaded();
    }
  });
  const newVideoLoaded = async () => {
    // check bookmark button
    const bookmarkBtnEixts = document.getElementsByClassName("bookmark-btn")[0];

    if (!bookmarkBtnEixts) {
      const bookmarkBtn = document.createElement("img");

      bookmarkBtn.src = chrome.runtime.getURL("assets/bookmark.png");
      bookmarkBtn.className = "ytp-button" + "bookmark-btn";
      bookmarkBtn.title = "Click to bookmark current timestamp";

      // found the dom elements to manipulate to add a button in the youtube player
      youtubeLeftControls =
        document.getElementsByClassName("ytp-left-controls")[0];
      youtubePlayer = document.getElementsByClassName("video-stream")[0];

      // add bookmark btn to the youtube roll
      youtubeLeftControls.appendChild(bookmarkBtn);
      // to set what the bookmark buttondoes
      bookmarkBtn.addEventListener("click", addNewBookMarkEventHandler);
    }
  };

  const addNewBookMarkEventHandler = () => {
    const currentTime = youtubePlayer.currentTime;
    const newBookmark = {
      time: currentTime,
      desc: "Bookmark at" + getTime(currentTime)
    };
    // console.log(newBookmark);
    
    //sync the time to chrome storage
    chrome.storage.sync.set({
      // things are stored injson
      [currentVideo]: JSON.stringify([...currentVideoBookmarks, newBookmark].sort((a, b) => a.time -b.time))//to save accoringly
    })
  };

  newVideoLoaded();
})();

const getTime = t => {
  let date = new Date(0);
  date.setSeconds(t);
  return date.toISOString().substr(11,8)
}