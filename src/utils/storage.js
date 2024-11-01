/**
 * sessionStorage
 */

const isAvailable = (function isAvailableIffe() {
  const test = 'test'
  try {
    sessionStorage.setItem(test, test)
    sessionStorage.removeItem(test)
    return true
  } catch (err) {
    return false
  }
}())

const storage = {
  get (key) {
    if (isAvailable) {
      return sessionStorage.getItem(key)
    }
    return null
  },

  set (key, value) {
    if (isAvailable) {
      return sessionStorage.setItem(key, value)
    }

    return null
  },
}

export default storage
