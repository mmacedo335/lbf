export function viewDevice(
    showInDesktop: boolean,
    showInMobile: boolean,
    isMobile: boolean
  ) {
    const hasMobile = isMobile && showInMobile
    const hasDesktop = !isMobile && showInDesktop
  
    return hasMobile || hasDesktop
  }
  