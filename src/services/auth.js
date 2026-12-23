// ====================================================================
//  TODO: CONNECT THESE TO YOUR REAL BACKEND
//
//  Right now they only WAIT for a moment and then succeed, so the forms
//  can be designed and tested. Nothing is sent anywhere and nobody is
//  really logged in.
//
//  When your API is ready, replace the body of each function with a
//  fetch() call and `throw new Error('message')` on failure — the pages
//  show that message under the form automatically.
// ====================================================================

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function login({ email, password }) {
  // Example of the real thing:
  // const res = await fetch('/api/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, password }),
  // })
  // if (!res.ok) throw new Error('Incorrect email or password')
  // return res.json()
  void email
  void password
  await wait(700)
  return { ok: true }
}

export async function signup({ name, email, password }) {
  void name
  void email
  void password
  await wait(900)
  return { ok: true }
}
