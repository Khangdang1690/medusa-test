const BASE_URL = "http://localhost:9000"

async function main() {
  try {
    const loginRes = await fetch(`${BASE_URL}/admin/auth`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email: "kaizerdang.work@gmail.com",
        password: "Qwertpoi123!@#",
      }),
      redirect: "manual",
    })

    if (!loginRes.ok) {
      const text = await loginRes.text()
      throw new Error(`Login failed: ${loginRes.status} ${text}`)
    }

    const setCookie = loginRes.headers.get("set-cookie")
    if (!setCookie) {
      throw new Error("No session cookie returned from login")
    }

    const listRes = await fetch(
      `${BASE_URL}/admin/brands?limit=15&offset=0&fields=id,name,description,logo_url,marketing_url,gln,other_legal,address`,
      {
        headers: { Cookie: setCookie },
      }
    )

    if (!listRes.ok) {
      const text = await listRes.text()
      throw new Error(`List failed: ${listRes.status} ${text}`)
    }

    const data = await listRes.json()
    console.log(JSON.stringify(data, null, 2))
  } catch (e) {
    console.error("Request failed:", e)
    process.exitCode = 1
  }
}

main()


