
// ======================================
// 1. COOKIES
// ======================================

function saveCookie() {

    const username = document.getElementById("cookieInput").value;

    if (!username) {
        alert("Please enter a username");
        return;
    }

    // Cookie expires after 1 day
    document.cookie =
        "username=" + encodeURIComponent(username) +
        "; max-age=86400; path=/; SameSite=Lax";

    document.getElementById("cookieResult").innerText =
        "Cookie saved successfully!";
}


function readCookie() {

    const cookies = document.cookie.split("; ");

    const usernameCookie = cookies.find(cookie =>
        cookie.startsWith("username=")
    );

    const result = usernameCookie
        ? decodeURIComponent(usernameCookie.split("=").slice(1).join("="))
        : "No username cookie found";

    document.getElementById("cookieResult").innerText = result;
}


function deleteCookie() {

    document.cookie =
        "username=; max-age=0; path=/; SameSite=Lax";

    document.getElementById("cookieResult").innerText =
        "Cookie deleted!";
}



// ======================================
// 2. LOCAL STORAGE
// ======================================

function saveLocalStorage() {

    const color = document.getElementById("localInput").value;

    if (!color) {
        alert("Please enter a color");
        return;
    }

    localStorage.setItem("favoriteColor", color);

    document.getElementById("localResult").innerText =
        "Data saved in Local Storage!";
}


function readLocalStorage() {

    const color = localStorage.getItem("favoriteColor");

    document.getElementById("localResult").innerText =
        color ?? "No data found";
}


function deleteLocalStorage() {

    localStorage.removeItem("favoriteColor");

    document.getElementById("localResult").innerText =
        "Local Storage data deleted!";
}



// ======================================
// 3. SESSION STORAGE
// ======================================

function saveSessionStorage() {

    const data = document.getElementById("sessionInput").value;

    if (!data) {
        alert("Please enter some data");
        return;
    }

    sessionStorage.setItem("temporaryData", data);

    document.getElementById("sessionResult").innerText =
        "Data saved in Session Storage!";
}


function readSessionStorage() {

    const data = sessionStorage.getItem("temporaryData");

    document.getElementById("sessionResult").innerText =
        data ?? "No session data found";
}


function deleteSessionStorage() {

    sessionStorage.removeItem("temporaryData");

    document.getElementById("sessionResult").innerText =
        "Session Storage data deleted!";
}



// ======================================
// 4. BROWSER CACHE API
// ======================================

const CACHE_NAME = "browser-demo-cache-v1";

async function cacheData() {

    try {

        const cache = await caches.open(CACHE_NAME);

        const response = new Response(
            "This is sample data stored in browser cache!",
            {
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        );

        await cache.put(
            new Request("/demo-cache-data"),
            response
        );

        document.getElementById("cacheResult").innerText =
            "Data successfully stored in Cache!";

    } catch (error) {

        document.getElementById("cacheResult").innerText =
            "Cache error: " + error.message;
    }
}


async function readCache() {

    try {

        const cache = await caches.open(CACHE_NAME);

        const response = await cache.match(
            new Request("/demo-cache-data")
        );

        if (response) {

            const data = await response.text();

            document.getElementById("cacheResult").innerText =
                "Cached Data: " + data;

        } else {

            document.getElementById("cacheResult").innerText =
                "No cached data found!";
        }

    } catch (error) {

        document.getElementById("cacheResult").innerText =
            "Cache error: " + error.message;
    }
}


async function deleteCache() {

    await caches.delete(CACHE_NAME);

    document.getElementById("cacheResult").innerText =
        "Cache deleted successfully!";
}



// ======================================
// 5. SERVICE WORKER REGISTRATION
// ======================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", async () => {

        try {

            await navigator.serviceWorker.register(
                "/service-worker.js"
            );

            console.log("Service Worker registered!");

        } catch (error) {

            console.error("Service Worker registration failed:", error);
        }

    });

}
