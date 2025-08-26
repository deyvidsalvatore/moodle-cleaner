function executeFunctionInTab(functionName) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (fnName) => {
        function removeInactiveActivities() {
          const activityNames = document.querySelectorAll(".activityname");

          activityNames.forEach((activity) => {
            const hasLink = activity.querySelector("a");

            if (!hasLink) {
              const liActivity = activity.closest("li.activity");

              if (liActivity) {
                liActivity.classList.add("moodle-hidden-by-extension");
                liActivity.style.display = "none";
              } else {
                const activityContainer = activity.closest(
                  ".activity-item, .mod-indent-outer"
                );

                if (activityContainer) {
                  activityContainer.classList.add("moodle-hidden-by-extension");
                  activityContainer.style.display = "none";
                } else {
                  activity.classList.add("moodle-hidden-by-extension");
                  activity.style.display = "none";
                }
              }
            }
          });

          console.log("[Moodle Cleaner] Atividades ocultadas.");
        }

        function waitForActivitiesToLoad() {
          console.log("[Moodle Cleaner] Iniciando observer...");

          const observer = new MutationObserver(() => {
            removeInactiveActivities();
          });

          observer.observe(document.body, {
            childList: true,
            subtree: true,
          });

          removeInactiveActivities();
        }

        function restoreActivities() {
          const hidden = document.querySelectorAll(
            ".moodle-hidden-by-extension"
          );

          hidden.forEach((el) => {
            el.style.display = "";
            el.classList.remove("moodle-hidden-by-extension");
          });

          console.log("[Moodle Cleaner] Atividades restauradas.");
        }

        if (fnName === "clean") {
          waitForActivitiesToLoad();
        } else if (fnName === "restore") {
          restoreActivities();
        }
      },
      args: [functionName],
    });
  });
}

document.getElementById("clean").addEventListener("click", () => {
  executeFunctionInTab("clean");
});

document.getElementById("restore").addEventListener("click", () => {
  executeFunctionInTab("restore");
});
