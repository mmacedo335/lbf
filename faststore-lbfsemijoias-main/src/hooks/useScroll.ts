const useScroll = () => {
  const blockScroll = () => {
    document.body.classList.add("no-scroll2");
  };

  const allowScroll = () => {
    document.body.classList.remove("no-scroll2");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  const hasScroll = () => {
    return !document.body.classList.contains("no-scroll2");
  };

  return { blockScroll, allowScroll, scrollToTop, hasScroll };
};

export { useScroll };
