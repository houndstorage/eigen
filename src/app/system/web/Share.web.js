const share = async ({ title, message, url }) => {
  if (typeof navigator !== "undefined" && navigator.share) {
    await navigator.share({ title, text: message, url })
    return { success: true }
  }

  return { success: false, dismissedAction: true }
}

const Share = {
  open: share,
  shareSingle: share,
}

export const Social = {}

export default Share
