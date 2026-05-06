import { useEffect } from "react";

const MetaTagCleanup = (): null => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const cleanupDuplicateMetaTags = () => {
      const metaRobots = document.querySelectorAll('meta[name="robots"]');
      if (metaRobots.length > 1) {
        for (let i = 1; i < metaRobots.length; i++) {
          metaRobots[i].remove();
        }
      }

      const metaDescriptions = document.querySelectorAll(
        'meta[name="description"]'
      );
      if (metaDescriptions.length > 1) {
        for (let i = 1; i < metaDescriptions.length; i++) {
          metaDescriptions[i].remove();
        }
      }

      const metaKeywords = document.querySelectorAll('meta[name="keywords"]');
      if (metaKeywords.length > 1) {
        for (let i = 1; i < metaKeywords.length; i++) {
          metaKeywords[i].remove();
        }
      }

      const metaViewports = document.querySelectorAll('meta[name="viewport"]');
      if (metaViewports.length > 1) {
        for (let i = 1; i < metaViewports.length; i++) {
          metaViewports[i].remove();
        }
      }

      const metaAuthors = document.querySelectorAll('meta[name="author"]');
      if (metaAuthors.length > 1) {
        for (let i = 1; i < metaAuthors.length; i++) {
          metaAuthors[i].remove();
        }
      }

      const metaGenerators = document.querySelectorAll(
        'meta[name="generator"]'
      );
      if (metaGenerators.length > 1) {
        for (let i = 1; i < metaGenerators.length; i++) {
          metaGenerators[i].remove();
        }
      }
    };

    cleanupDuplicateMetaTags();

    const timeoutId = setTimeout(cleanupDuplicateMetaTags, 100);

    const observer = new MutationObserver((mutations) => {
      let shouldCleanup = false;
      mutations.forEach((mutation) => {
        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element;
              if (
                element.tagName === "META" &&
                (element.getAttribute("name") === "robots" ||
                  element.getAttribute("name") === "description" ||
                  element.getAttribute("name") === "keywords" ||
                  element.getAttribute("name") === "viewport" ||
                  element.getAttribute("name") === "author" ||
                  element.getAttribute("name") === "generator")
              ) {
                shouldCleanup = true;
              }
            }
          });
        }
      });

      if (shouldCleanup) {
        setTimeout(cleanupDuplicateMetaTags, 50);
      }
    });

    const head = document.head;
    if (head) {
      observer.observe(head, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  return null;
};

export default MetaTagCleanup;
